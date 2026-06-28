from http import HTTPStatus
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import parse_qs
import hashlib
import hmac
import os
import time


HOST = "0.0.0.0"
PORT = int(os.environ.get("HANDBOOK_PORT", "8289"))
PASSWORD = os.environ.get("HANDBOOK_PASSWORD", "0127")
ROOT = Path(__file__).resolve().parents[3]
COOKIE_NAME = "handbook_access"
SECRET = hashlib.sha256((PASSWORD + str(ROOT)).encode("utf-8")).hexdigest()


def make_token() -> str:
    stamp = str(int(time.time() // 86400))
    digest = hmac.new(SECRET.encode("utf-8"), stamp.encode("utf-8"), hashlib.sha256).hexdigest()
    return f"{stamp}.{digest}"


def valid_token(token: str) -> bool:
    try:
        stamp, digest = token.split(".", 1)
    except ValueError:
        return False
    expected = hmac.new(SECRET.encode("utf-8"), stamp.encode("utf-8"), hashlib.sha256).hexdigest()
    return hmac.compare_digest(digest, expected)


LOGIN_PAGE = """<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>电子元器件宝典 - 内网访问</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; font-family: "Microsoft YaHei", Arial, sans-serif; background: #101418; color: #edf2f7; }
    main { width: min(360px, calc(100vw - 40px)); }
    h1 { margin: 0 0 10px; font-size: 24px; font-weight: 700; }
    p { margin: 0 0 20px; color: #9fb0bf; line-height: 1.7; }
    form { display: grid; gap: 12px; }
    input { height: 44px; border: 1px solid #344452; border-radius: 8px; background: #17202a; color: #fff; padding: 0 12px; font-size: 16px; outline: none; }
    input:focus { border-color: #5fb3ff; box-shadow: 0 0 0 3px rgba(95,179,255,.18); }
    button { height: 44px; border: 0; border-radius: 8px; background: #5fb3ff; color: #071019; font-size: 15px; font-weight: 700; cursor: pointer; }
    .error { margin-top: 12px; color: #ffb3b3; min-height: 22px; }
  </style>
</head>
<body>
  <main>
    <h1>电子元器件宝典</h1>
    <p>请输入访问密码</p>
    <form method="post" action="/__login">
      <input name="password" type="password" autocomplete="current-password" autofocus />
      <button type="submit">进入</button>
    </form>
    <div class="error">{error}</div>
  </main>
</body>
</html>"""


class PasswordHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def has_access(self) -> bool:
        cookie = self.headers.get("Cookie", "")
        for item in cookie.split(";"):
            item = item.strip()
            if item.startswith(COOKIE_NAME + "="):
                return valid_token(item.split("=", 1)[1])
        return False

    def show_login(self, error: str = "") -> None:
        body = LOGIN_PAGE.replace("{error}", error).encode("utf-8")
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self) -> None:
        if self.path != "/__login":
            self.send_error(HTTPStatus.NOT_FOUND)
            return
        length = int(self.headers.get("Content-Length", "0") or "0")
        data = self.rfile.read(length).decode("utf-8", errors="ignore")
        password = parse_qs(data).get("password", [""])[0]
        if password != PASSWORD:
            self.show_login("密码不正确")
            return
        self.send_response(HTTPStatus.FOUND)
        self.send_header("Location", "/opendesign/mockups/electronic-components-handbook/index.html")
        self.send_header("Set-Cookie", f"{COOKIE_NAME}={make_token()}; Path=/; SameSite=Lax")
        self.end_headers()

    def do_GET(self) -> None:
        if self.path.startswith("/__login"):
            self.show_login()
            return
        if not self.has_access():
            self.show_login()
            return
        super().do_GET()

    def do_HEAD(self) -> None:
        if not self.has_access():
            self.send_response(HTTPStatus.UNAUTHORIZED)
            self.end_headers()
            return
        super().do_HEAD()


if __name__ == "__main__":
    print(f"Serving {ROOT} on http://{HOST}:{PORT}")
    ThreadingHTTPServer((HOST, PORT), PasswordHandler).serve_forever()
