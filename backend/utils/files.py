import os


def cleanup_temp_file(path: str) -> None:
    """
    Аккуратно удаляет временный файл, если он существует.
    Silently deletes a temporary file if it exists.
    """
    try:
        if path and os.path.exists(path):
            os.remove(path)
    except OSError:
        # Не мешаем ответу API из-за проблем очистки / Do not break API response on cleanup errors
        pass


def safe_join_under(base_dir: str, rel_path: str) -> str:
    """
    Безопасно склеивает базовую папку и относительный путь.
    Защита от Path Traversal / Zip Slip.
    Safely joins base dir with a relative path (Path Traversal / Zip Slip protection).

    :raises ValueError: если путь пустой, содержит '..' или выходит за пределы base_dir.
    """
    rel = (rel_path or "").replace("\\", "/").lstrip("/")
    if not rel or ".." in rel.split("/"):
        raise ValueError("Unsafe path / Небезопасный путь")

    base_abs = os.path.abspath(base_dir)
    target = os.path.abspath(os.path.join(base_abs, rel))

    # Разрешаем только пути строго внутри base_dir / Only allow paths strictly under base_dir
    if not (target == base_abs or target.startswith(base_abs + os.sep)):
        raise ValueError("Path escapes base directory / Путь выходит за пределы папки")
    return target