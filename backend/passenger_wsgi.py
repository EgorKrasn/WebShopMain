
import os
import sys
import traceback

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from mangum import Mangum
from main import app

_mangum_handler = Mangum(app, lifespan="off")

def application(environ, start_response):
    import base64
    try:
        path = environ.get("PATH_INFO", "")
        if not path.startswith("/api") and path not in ("/robots.txt", "/sitemap.xml") and not path.startswith("/uploads"):
            path = "/api" + (path if path.startswith("/") else f"/{path}")

        method = environ.get("REQUEST_METHOD", "GET").upper()
        query_string = environ.get("QUERY_STRING", "")

        try:
            content_length = int(environ.get("CONTENT_LENGTH") or 0)
        except ValueError:
            content_length = 0

        body_bytes = b""
        if content_length > 0 and "wsgi.input" in environ:
            body_bytes = environ["wsgi.input"].read(content_length)

        headers = {}
        for key, val in environ.items():
            if key.startswith("HTTP_"):
                header_name = key[5:].replace("_", "-").lower()
                headers[header_name] = val
        if environ.get("CONTENT_TYPE"):
            headers["content-type"] = environ["CONTENT_TYPE"]
        if content_length > 0:
            headers["content-length"] = str(content_length)

        event = {
            "version": "2.0",
            "routeKey": "$default",
            "rawPath": path,
            "rawQueryString": query_string,
            "headers": headers,
            "requestContext": {
                "http": {
                    "method": method,
                    "path": path,
                    "protocol": environ.get("SERVER_PROTOCOL", "HTTP/1.1"),
                    "sourceIp": environ.get("REMOTE_ADDR", "127.0.0.1"),
                    "userAgent": headers.get("user-agent", ""),
                }
            },
            "body": base64.b64encode(body_bytes).decode("ascii") if body_bytes else None,
            "isBase64Encoded": bool(body_bytes),
        }

        response = _mangum_handler(event, {})
        status_code = int(response.get("statusCode", 200))
        resp_headers = [(k, str(v)) for k, v in (response.get("headers") or {}).items()]

        for cookie in response.get("cookies") or []:
            resp_headers.append(("Set-Cookie", str(cookie)))

        resp_body = response.get("body", "")
        if response.get("isBase64Encoded"):
            resp_bytes = base64.b64decode(resp_body)
        elif isinstance(resp_body, bytes):
            resp_bytes = resp_body
        else:
            resp_bytes = str(resp_body).encode("utf-8")

        if status_code >= 500:
            with open(os.path.join(BASE_DIR, "error_debug.log"), "a", encoding="utf-8") as f:
                f.write(f"\n--- 500 ERROR on {method} {path} ---\n{resp_bytes.decode('utf-8', errors='replace')}\n")

        start_response(f"{status_code} OK", resp_headers)
        return [resp_bytes]
    except Exception:
        with open(os.path.join(BASE_DIR, "error_debug.log"), "a", encoding="utf-8") as f:
            f.write("\n--- UNHANDLED WSGI EXCEPTION ---\n")
            traceback.print_exc(file=f)
        raise
