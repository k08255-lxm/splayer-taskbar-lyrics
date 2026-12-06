"""Package the same mod directory that folium-compound checks for signing."""
import hashlib
import json
import os
from pathlib import Path
import subprocess
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

root = Path(__file__).resolve().parents[2]
manifest = json.loads((root / "mod.json").read_text(encoding="utf-8"))
output = root / ".build" / "dist"
output.mkdir(parents=True, exist_ok=True)
archive = output / f"{manifest['id']}-{manifest['version']}-win-x64.zip"
build_dir = Path(os.environ.get("CARGO_TARGET_DIR", root / ".build/cargo"))
compiled = (build_dir / "release/taskbar_lyric.dll").read_bytes()
if compiled != (root / "native/taskbar-lyric.node").read_bytes():
    raise ValueError("Rebuilt module does not match the submission")

paths = subprocess.check_output(
    ["git", "ls-files", "--cached", "--others", "--exclude-standard", "-z"], cwd=root
).decode("utf-8").split("\0")
with ZipFile(archive, "w") as bundle:
    for relative in sorted(filter(None, paths)):
        if any(part.startswith(".") or part == "node_modules" for part in Path(relative).parts):
            continue
        source = root / relative
        if not source.exists():  # A tracked file may have been removed in the worktree.
            continue
        entry = ZipInfo(f"{manifest['id']}/{relative}")
        data = compiled if relative == "native/taskbar-lyric.node" else source.read_bytes()
        bundle.writestr(entry, data, compress_type=ZIP_DEFLATED)

print(f"{hashlib.sha256(archive.read_bytes()).hexdigest()}  {archive.name}")
