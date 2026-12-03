import html

import email_service


def _esc(value: str | None) -> str:
    """
    HTML-экранирование пользовательских данных перед вставкой в письмо.
    HTML-escape user-provided values before inserting into an email body.
    """
    if value is None:
        return ""
    return html.escape(str(value), quote=False)


def send_bulk_wholesale_emails(
    recipients: list[dict],
    subject: str,
    message_text: str,
    attachment_bytes: bytes | None = None,
    attachment_filename: str | None = None,
) -> None:
    """
    Массовая рассылка одобренным юрлицам.
    Шлёт письмо каждому получателю из `recipients` с общим HTML-шаблоном.
    Bulk email dispatch to approved wholesale users.
    Sends one personalized email per recipient with a shared HTML template.
    """
    # Экранируем каждую строку пользовательского текста / Escape each user text line
    safe_paragraphs = "".join(
        f"<p style='margin: 0 0 12px;'>{_esc(line.strip())}</p>"
        for line in message_text.splitlines()
        if line.strip()
    )

    for rec in recipients:
        to_email = rec.get("email")
        if not to_email:
            continue

        greeting_name_raw = rec.get("companyName") or rec.get("fullName") or "Уважаемый партнёр"
        greeting_name = _esc(greeting_name_raw)

        html_body = f"""
        <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.55; max-width: 640px;">
          <div style="background-color: #0f172a; color: #ffffff; padding: 16px 20px; border-radius: 10px 10px 0 0;">
            <strong style="font-size: 16px; color: #A3D2F9;">ООО «Сандринтайм»</strong>
            <div style="font-size: 12px; color: #94a3b8; margin-top: 2px;">Оптовый отдел часов и интерьерной электроники</div>
          </div>
          <div style="border: 1px solid #e2e8f0; border-top: none; padding: 20px; border-radius: 0 0 10px 10px;">
            <p style="margin: 0 0 14px;">Здравствуйте, <strong>{greeting_name}</strong>!</p>
            {safe_paragraphs}
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 18px 0;" />
            <p style="color: #475569; font-size: 13px; margin: 0;">
              С уважением, отдел оптовых продаж <strong>ООО «Сандринтайм»</strong><br>
              Тел.: +375 (29) 651-19-83 • Минский р-н, ТРЦ «Экспобел», пав. 218/219
            </p>
          </div>
        </div>
        """

        text_body = (
            f"Здравствуйте, {greeting_name_raw}!\n\n"
            f"{message_text}\n\n"
            f"---\n"
            f"С уважением, ООО «Сандринтайм» (+375 29 651-19-83)"
        )

        email_service.send_email(
            to_email=to_email,
            subject=subject,
            html_body=html_body,
            text_body=text_body,
            attachment_bytes=attachment_bytes,
            attachment_filename=attachment_filename,
        )