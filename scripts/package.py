"""Build the unpublished manual-install archive from the integration tree."""

from pathlib import Path
import json
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
DOMAIN = "headache_insights"
COMPONENT = ROOT / "custom_components" / DOMAIN
FILE_TYPES = {".py", ".json", ".png", ".js", ".txt"}
REQUIRED = (
    "__init__.py", "manifest.json", "config_flow.py", "www/headache_insights.js",
    "translations/en.json", "translations/nl.json", "brand/icon.png",
    "LICENSE", "THIRD_PARTY_NOTICES.txt",
)


def build():
    if {entry.name for entry in COMPONENT.parent.iterdir() if entry.is_dir()} != {DOMAIN}:
        raise SystemExit("HACS expects exactly one integration directory.")
    for name in REQUIRED:
        if not (COMPONENT / name).is_file():
            raise SystemExit(f"Missing package file: {name}")
    manifest = json.loads((COMPONENT / "manifest.json").read_bytes())
    hacs = json.loads((ROOT / "hacs.json").read_bytes())
    if manifest["domain"] != DOMAIN or manifest["name"] != hacs["name"] or not all(
        manifest[key] for key in ("documentation", "issue_tracker", "codeowners", "version")
    ):
        raise SystemExit("Incomplete or inconsistent release metadata.")
    files = [ROOT / name for name in ("README.md", "LICENSE", "hacs.json")]
    files.extend(
        path for path in COMPONENT.rglob("*")
        if path.is_file()
        and not any(part.startswith(".") or part == "__pycache__" for part in path.relative_to(COMPONENT).parts)
        and (path.suffix in FILE_TYPES or path.name == "LICENSE")
    )
    destination = ROOT / "dist" / f"{DOMAIN}-{manifest['version']}.zip"
    destination.parent.mkdir(exist_ok=True)
    with ZipFile(destination, "w", compression=ZIP_DEFLATED) as archive:
        for path in sorted(files):
            if path.is_symlink():
                raise SystemExit(f"Symbolic link in package: {path.name}")
            item = ZipInfo(path.relative_to(ROOT).as_posix())
            item.external_attr = 0o100644 << 16
            archive.writestr(item, path.read_bytes(), compress_type=ZIP_DEFLATED)
    print(destination)


if __name__ == "__main__":
    build()
