from pathlib import Path
import base64

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "public" / "move-me"

html = (APP / "index.html").read_text()
styles = (APP / "styles.css").read_text()
crowd_image = base64.b64encode((APP / "assets" / "dance-floor-crowd.jpg").read_bytes()).decode("ascii")
styles = styles.replace(
    'url("assets/dance-floor-crowd.jpg")',
    f'url("data:image/jpeg;base64,{crowd_image}")',
)
data = (APP / "game-data.js").read_text()
crowd = (APP / "crowd.js").read_text()
app = (APP / "app.js").read_text()
app = app.replace(
    "if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});",
    "/* Single-file edition: all game assets are inline; no service worker required. */",
)

# Inline every runtime dependency so the downloaded MoveMe.html opens by itself,
# including from Android's Downloads folder and file:// URLs.
html = html.replace(
    '<link rel="manifest" href="manifest.json"><link rel="stylesheet" href="styles.css">',
    f"<style>\n{styles}\n</style>",
)
html = html.replace(
    '<script src="game-data.js"></script><script src="crowd.js"></script><script src="app.js"></script>',
    f"<script>\n{data}\n</script><script>\n{crowd}\n</script><script>\n{app}\n</script>",
)

# In a one-file edition, the offline button saves a fresh standalone HTML file
# rather than linking to a neighboring ZIP that may not be present.
old = "function downloadPackage(){const a=document.createElement('a');a.href='MoveMe-offline.zip';a.download='MoveMe-offline.zip';document.body.append(a);a.click();a.remove();toast('Downloading the complete offline game ZIP. Unzip, then open index.html.');}"
new = """function downloadPackage(){const copy=document.documentElement.cloneNode(true);copy.querySelector('#crowd')?.replaceChildren();copy.querySelectorAll('.waveform,#scenarioGrid,#libraryFilters,#trackList').forEach(node=>node.replaceChildren());copy.querySelectorAll('dialog').forEach(node=>node.removeAttribute('open'));const blob=new Blob(['<!doctype html>\\n'+copy.outerHTML],{type:'text/html'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='MoveMe.html';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Saving a standalone MoveMe.html file. Open it directly to play offline.');}"""
if old not in html:
    raise SystemExit("Could not find the download handler to replace")
html = html.replace(old, new)

# Ensure no external runtime assets remain.
if any(token in html for token in ('src="app.js"', 'src="game-data.js"', 'src="crowd.js"', 'href="styles.css"')):
    raise SystemExit("MoveMe.html still has external runtime dependencies")

(APP / "MoveMe.html").write_text(html)
(ROOT / "public" / "MoveMe.html").write_text(html)
(ROOT / "docs" / "moveme" / "MoveMe.html").write_text(html)
print(f"Built standalone MoveMe.html ({len(html.encode())} bytes)")
