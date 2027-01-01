"""Generate complete issue PDF and EPUB with the web reader and send them to a private Telegram chat."""
import contextlib
import functools
import http.server
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile
import threading
import urllib.error
import urllib.request
import uuid
import zipfile
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
WEEK = re.compile(r"20\d{2}-W(?:0[1-9]|[1-4]\d|5[0-3])")

def only_exporter_revision(before, after, path):
    """Do not resend older issues for a cache-busting-only HTML edit."""
    if not path.endswith(".html"):
        return False
    try:
        old = subprocess.check_output(["git", "show", f"{before}:{path}"], cwd=ROOT, stderr=subprocess.DEVNULL)
        new = subprocess.check_output(["git", "show", f"{after}:{path}"], cwd=ROOT, stderr=subprocess.DEVNULL)
    except subprocess.CalledProcessError:
        return False
    def normalize(data):
        return re.sub(rb'(issue-pdf\.js)\?v=[A-Za-z0-9._-]+(?=["\'])', rb'\1', data)
    return old != new and normalize(old) == normalize(new)

def select_weeks():
    manual = os.environ.get("ISSUE_WEEK", "").strip()
    if manual:
        if not WEEK.fullmatch(manual) or not (DOCS / manual / "index.html").is_file():
            raise SystemExit("Semana inexistente o formato no válido.")
        return [manual]
    before = os.environ.get("BEFORE_SHA", "")
    after = os.environ.get("AFTER_SHA", "")
    if not re.fullmatch(r"[a-f0-9]{40}", before) or not re.fullmatch(r"[a-f0-9]{40}", after) or before == "0" * 40:
        raise SystemExit("No se puede identificar de forma segura una edición publicada; usa la ejecución manual.")
    changes = subprocess.check_output(
        ["git", "diff", "--name-only", before, after, "--", "docs"], cwd=ROOT, text=True
    ).splitlines()
    # Explicit, single-commit editorial corrections to existing editions can opt out
    # of duplicate Telegram deliveries. Manual dispatch and newly created issues
    # are never suppressed by this marker.
    rev_count = subprocess.check_output(["git", "rev-list", "--count", f"{before}..{after}"], cwd=ROOT, text=True).strip()
    message = subprocess.check_output(["git", "log", "-1", "--format=%B", after], cwd=ROOT, text=True)
    if rev_count == "1" and re.search(r"^Telegram-Delivery: skip-editorial$", message, re.M):
        changed_weeks = {p.split("/")[1] for p in changes if len(p.split("/")) > 2 and WEEK.fullmatch(p.split("/")[1])}
        if all(subprocess.run(["git", "cat-file", "-e", f"{before}:docs/{week}/index.html"], cwd=ROOT, capture_output=True).returncode == 0 for week in changed_weeks):
            print("Corrección editorial de ediciones existentes: no se reenvía Telegram.")
            return []
    weeks = set()
    for path in changes:
        parts = path.split("/")
        if len(parts) > 2 and WEEK.fullmatch(parts[1]) and (DOCS / parts[1] / "index.html").is_file():
            if not only_exporter_revision(before, after, path):
                weeks.add(parts[1])
    return sorted(weeks)

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass

@contextlib.contextmanager
def local_site():
    handler = functools.partial(QuietHandler, directory=str(DOCS))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        yield f"http://127.0.0.1:{server.server_port}"
    finally:
        server.shutdown()
        server.server_close()
        thread.join()

def generate_issue(browser, base_url, week, outdir, fmt):
    path = outdir / f"Research_Tech_{week}.{fmt}"
    page = browser.new_page(accept_downloads=True)
    try:
        page.goto(f"{base_url}/{week}/index.html", wait_until="networkidle")
        button = page.locator(f"[data-download-issue-{fmt}]").first
        button.wait_for(state="visible", timeout=30000)
        with page.expect_download(timeout=150000) as download_info:
            button.click()
        download_info.value.save_as(path)
        if fmt == "pdf":
            with path.open("rb") as f:
                if f.read(5) != b"%PDF-":
                    raise SystemExit(f"El archivo generado para {week} no es un PDF válido.")
        elif fmt == "epub":
            try:
                with zipfile.ZipFile(path) as book:
                    first = book.infolist()[0]
                    if (first.filename != "mimetype" or first.compress_type != zipfile.ZIP_STORED
                            or book.read("mimetype") != b"application/epub+zip" or book.testzip() is not None):
                        raise ValueError("EPUB no válido")
                    opf = ET.fromstring(book.read("OEBPS/content.opf"))
                    ns = {"p": "http://www.idpf.org/2007/opf"}
                    spine = opf.findall(".//p:itemref", ns)
                    if len(spine) < 4:
                        raise ValueError("Edición sin artículos")
                    for name in book.namelist():
                        if name.endswith((".xhtml", ".opf", ".ncx", ".xml")):
                            ET.fromstring(book.read(name))
            except (ValueError, KeyError, zipfile.BadZipFile, ET.ParseError) as error:
                raise SystemExit(f"El EPUB generado para {week} no es válido.") from error
        if path.stat().st_size > 50_000_000:
            raise SystemExit(f"El {fmt.upper()} de {week} supera el límite de Telegram.")
        return path
    finally:
        page.close()

def send_document(token, chat_id, week, path):
    boundary = uuid.uuid4().hex
    fmt = path.suffix[1:].upper()
    media_type = "application/epub+zip" if fmt == "EPUB" else "application/pdf"
    chunks = []
    for key, value in [("chat_id", chat_id), ("caption", f"Research & Tech · {week} · {fmt}\n\nRevista: https://javicond3-formacion.github.io/news-tech/{week}/\nArchivo de ediciones: https://javicond3-formacion.github.io/news-tech/")]:
        chunks.append(f'--{boundary}\r\nContent-Disposition: form-data; name="{key}"\r\n\r\n{value}\r\n'.encode())
    chunks.append(f'--{boundary}\r\nContent-Disposition: form-data; name="document"; filename="{path.name}"\r\nContent-Type: {media_type}\r\n\r\n'.encode())
    chunks += [path.read_bytes(), f"\r\n--{boundary}--\r\n".encode()]
    request = urllib.request.Request(
        f"https://api.telegram.org/bot{token}/sendDocument",
        data=b"".join(chunks),
        headers={"Content-Type": f"multipart/form-data; boundary={boundary}"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=120) as response:
            result = json.load(response)
    except urllib.error.HTTPError as error:
        raise SystemExit(f"Telegram rechazó {week} (HTTP {error.code}). Comprueba el token, el chat ID y que hayas iniciado el bot.") from None
    except Exception:
        raise SystemExit(f"No se pudo confirmar el envío de {week}. Comprueba Telegram antes de repetirlo.") from None
    if not result.get("ok"):
        raise SystemExit(f"Telegram no confirmó el envío de {week}.")
    print(f"Telegram: {fmt} enviado correctamente para {week}.")

def main():
    weeks = select_weeks()
    if not weeks:
        print("No hay ediciones nuevas o modificadas; no se envía nada.")
        return
    token = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
    chat_id = os.environ.get("TELEGRAM_CHAT_ID", "").strip()
    if not re.fullmatch(r"\d+:[A-Za-z0-9_-]+", token) or not re.fullmatch(r"\d+", chat_id):
        raise SystemExit("Faltan credenciales válidas para un chat privado.")
    chosen = os.environ.get("ISSUE_FORMAT", "").strip().lower() or "both"
    if chosen not in {"both", "pdf", "epub"}:
        raise SystemExit("Formato no válido: both, pdf o epub.")
    formats = ["pdf", "epub"] if chosen == "both" else [chosen]
    from playwright.sync_api import sync_playwright
    with tempfile.TemporaryDirectory() as temp, local_site() as base_url, sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        try:
            for week in weeks:
                files = [generate_issue(browser, base_url, week, Path(temp), fmt) for fmt in formats]
                for path in files:
                    send_document(token, chat_id, week, path)
        finally:
            browser.close()

if __name__ == "__main__":
    main()
