import html
import io
import re
import zipfile
import xml.etree.ElementTree as ET
from typing import List, Tuple

# Ограничения безопасности для защиты от Zip-бомб и переполнения памяти
# Security limits to prevent Zip-bombs and memory exhaustion
MAX_DOCX_UPLOAD_BYTES = 5 * 1024 * 1024       # 5 МБ исходный .docx
MAX_DOCUMENT_XML_BYTES = 10 * 1024 * 1024    # 10 МБ распакованный word/document.xml
ZIP_MAGIC = b"PK\x03\x04"

W_NS = "{http://schemas." + "openxmlformats.org/wordprocessingml/2006/main}"

# Разрешённые теги при сохранении HTML из редактора админки
# Allowed HTML tags when saving edited HTML from admin panel
ALLOWED_HTML_TAGS = {"h2", "h3", "p", "ul", "ol", "li", "strong", "b", "em", "i", "br"}


class DocxParseError(ValueError):
    """Безопасная ошибка валидации/парсинга .docx для отображения администратору."""


def _read_zip_member_bounded(zf: zipfile.ZipFile, member_name: str, max_bytes: int) -> bytes:
    """
    Читает файл из ZIP-архива потоково с жёстким лимитом байт (защита от Zip-бомб).
    Reads a ZIP member in chunks with a hard byte limit (Zip-bomb protection).
    """
    try:
        info = zf.getinfo(member_name)
    except KeyError as exc:
        raise DocxParseError("Файл повреждён или не является корректным документом .docx") from exc

    if info.file_size > max_bytes:
        raise DocxParseError("Содержимое документа превышает допустимый размер (10 МБ)")

    chunks: List[bytes] = []
    total = 0
    with zf.open(info, "r") as stream:
        while True:
            chunk = stream.read(65536)
            if not chunk:
                break
            total += len(chunk)
            if total > max_bytes:
                raise DocxParseError("Обнаружено превышение размера при распаковке документа")
            chunks.append(chunk)
    return b"".join(chunks)


def _extract_run_html(run_elem: ET.Element) -> str:
    """
    Извлекает текст из одного текстового блока <w:r> с сохранением <strong> / <em> и экранированием.
    Extracts text from a single <w:r> run preserving <strong> / <em> and escaping HTML.
    """
    parts: List[str] = []
    for child in run_elem:
        if child.tag == f"{W_NS}t" and child.text:
            parts.append(html.escape(child.text, quote=True))
        elif child.tag == f"{W_NS}br":
            parts.append("<br>")
        elif child.tag == f"{W_NS}tab":
            parts.append(" ")

    text_html = "".join(parts)
    if not text_html:
        return ""

    rpr = run_elem.find(f"{W_NS}rPr")
    if rpr is not None:
        is_bold = rpr.find(f"{W_NS}b") is not None
        is_italic = rpr.find(f"{W_NS}i") is not None
        # В Word <w:b w:val="0"/> или <w:b w:val="false"/> отключает жирность
        # In Word <w:b w:val="0"/> or <w:b w:val="false"/> explicitly turns bold off
        b_elem = rpr.find(f"{W_NS}b")
        if b_elem is not None and b_elem.attrib.get(f"{W_NS}val") in ("0", "false"):
            is_bold = False
        i_elem = rpr.find(f"{W_NS}i")
        if i_elem is not None and i_elem.attrib.get(f"{W_NS}val") in ("0", "false"):
            is_italic = False

        if is_bold:
            text_html = f"<strong>{text_html}</strong>"
        if is_italic:
            text_html = f"<em>{text_html}</em>"

    return text_html


def _detect_paragraph_kind(p_elem: ET.Element, plain_text: str) -> str:
    """
    Определяет тип абзаца: 'h2', 'h3', 'li' или 'p'.
    Detects paragraph type: 'h2', 'h3', 'li' or 'p'.
    """
    ppr = p_elem.find(f"{W_NS}pPr")
    style_val = ""
    has_numpr = False

    if ppr is not None:
        pstyle = ppr.find(f"{W_NS}pStyle")
        if pstyle is not None:
            style_val = (pstyle.attrib.get(f"{W_NS}val") or "").lower()
        if ppr.find(f"{W_NS}numPr") is not None:
            has_numpr = True

    if style_val in ("title", "heading1", "1", "заголовок1"):
        return "h2"
    if style_val in ("heading2", "heading3", "2", "3", "заголовок2", "заголовок3"):
        return "h3"
    if has_numpr or "list" in style_val:
        return "li"

    # Эвристика для документов без явных стилей Word:
    # 1) Нумерованные разделы вида "1. Общие положения"
    if re.match(r"^\d+\.\s+[А-ЯЁA-Z][^.]{2,110}$", plain_text):
        return "h3"
    # 2) Маркированные строки, начинающиеся с "•", "-", "—" или закончившиеся ";"
    if plain_text.startswith(("• ", "- ", "— ", "* ")):
        return "li"

    return "p"


def parse_docx_to_safe_html(file_bytes: bytes) -> Tuple[str, str]:
    """
    Парсит .docx в безопасный HTML и извлекает заголовок документа.
    Parses .docx bytes into safe HTML and extracts the document title.

    Returns:
        (extracted_title, safe_html)
    """
    if not file_bytes or len(file_bytes) > MAX_DOCX_UPLOAD_BYTES:
        raise DocxParseError("Размер файла должен быть от 1 байта до 5 МБ")

    if not file_bytes.startswith(ZIP_MAGIC):
        raise DocxParseError("Поддерживаются только современные файлы Word формата .docx")

    try:
        zf = zipfile.ZipFile(io.BytesIO(file_bytes), "r")
    except zipfile.BadZipFile as exc:
        raise DocxParseError("Не удалось открыть .docx: файл повреждён") from exc

    with zf:
        xml_bytes = _read_zip_member_bounded(zf, "word/document.xml", MAX_DOCUMENT_XML_BYTES)

    # Блокируем DOCTYPE/ENTITY на уровне сырого XML до парсинга
    # Block DOCTYPE/ENTITY in raw XML before parsing
    if b"<!DOCTYPE" in xml_bytes[:4096] or b"<!ENTITY" in xml_bytes[:4096]:
        raise DocxParseError("Документ содержит запрещённые XML-конструкции")

    try:
        root = ET.fromstring(xml_bytes)
    except ET.ParseError as exc:
        raise DocxParseError("Ошибка чтения XML-структуры документа .docx") from exc

    body = root.find(f"{W_NS}body")
    if body is None:
        raise DocxParseError("В документе отсутствует текстовое содержимое")

    blocks: List[str] = []
    in_list = False
    extracted_title = ""

    for elem in body:
        if elem.tag != f"{W_NS}p":
            continue

        # Собираем чистый текст для анализа структуры и заголовка
        plain_parts = [
            t.text for t in elem.iter(f"{W_NS}t") if t.text
        ]
        plain_text = "".join(plain_parts).strip()
        if not plain_text:
            continue

        # Первый непустой абзац считаем главным заголовком документа
        if not extracted_title:
            extracted_title = plain_text[:250]
            continue

        # Собираем HTML внутри абзаца (включая гиперссылки <w:hyperlink>)
        inner_parts: List[str] = []
        for child in elem:
            if child.tag == f"{W_NS}r":
                inner_parts.append(_extract_run_html(child))
            elif child.tag == f"{W_NS}hyperlink":
                for h_run in child.findall(f"{W_NS}r"):
                    inner_parts.append(_extract_run_html(h_run))

        inner_html = "".join(inner_parts).strip()
        if not inner_html:
            inner_html = html.escape(plain_text, quote=True)

        kind = _detect_paragraph_kind(elem, plain_text)

        if kind == "li":
            # Убираем дублирующий текстовый маркер в начале пункта списка
            cleaned_inner = re.sub(r"^(?:•|-|—|\*)\s+", "", inner_html)
            if not in_list:
                blocks.append("<ul>")
                in_list = True
            blocks.append(f"  <li>{cleaned_inner}</li>")
        else:
            if in_list:
                blocks.append("</ul>")
                in_list = False
            if kind == "h2":
                blocks.append(f"<h2>{inner_html}</h2>")
            elif kind == "h3":
                blocks.append(f"<h3>{inner_html}</h3>")
            else:
                blocks.append(f"<p>{inner_html}</p>")

    if in_list:
        blocks.append("</ul>")

    if not blocks and not extracted_title:
        raise DocxParseError("Документ .docx не содержит распознаваемого текста")

    safe_html = "\n".join(blocks)
    return extracted_title or "Политика в отношении обработки персональных данных", safe_html


def sanitize_legal_html(raw_html: str) -> str:
    """
    Санитизирует HTML при ручном редактировании в админ-панели (whitelist тегов без атрибутов).
    Sanitizes HTML when manually edited in admin panel (tag whitelist without attributes).
    """
    # Удаляем опасные блоки целиком вместе с содержимым
    cleaned = re.sub(r"<\s*(script|style|iframe|object|embed)[^>]*>.*?<\s*/\s*\1\s*>", "", raw_html, flags=re.I | re.S)

    def _replace_tag(match: re.Match) -> str:
        slash = match.group(1) or ""
        tag = match.group(2).lower()
        if tag in ALLOWED_HTML_TAGS:
            if tag == "br":
                return "<br>"
            return f"<{slash}{tag}>"
        return ""

    cleaned = re.sub(r"<\s*(/?)\s*([a-zA-Z0-9]+)(?:\s[^>]*)?>", _replace_tag, cleaned)
    return cleaned.strip()