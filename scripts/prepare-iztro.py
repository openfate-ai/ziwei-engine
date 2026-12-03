"""Reproduce the iztro dependency archive; the only changed member is its npm manifest."""

import argparse
import base64
import gzip
import hashlib
import io
import json
import tarfile
import urllib.request
from pathlib import Path

SOURCE = "https://registry.npmjs.org/iztro/-/iztro-2.5.8.tgz"
SHA512 = "kgyyvxdSEvgJxi6zvHpvzGbXZLGXCdhTHYK2Pe/sRdBIQ7RfCArvupmg2ChUMQCSQGomW7XCI0gWwUuKJwPENg=="
TARGET = Path(__file__).resolve().parents[1] / "vendor" / "iztro-2.5.8-openfate.1.tgz"


def members(archive):
    with tarfile.open(fileobj=io.BytesIO(archive), mode="r:gz") as package:
        return {entry.name: package.extractfile(entry).read() for entry in package if entry.isfile()}


def rebuild():
    with urllib.request.urlopen(SOURCE, timeout=45) as response:
        original = response.read()
    if base64.b64encode(hashlib.sha512(original).digest()).decode() != SHA512:
        raise ValueError("The original iztro archive differs from its published npm integrity.")
    files = members(original)
    manifest = json.loads(files["package/package.json"])
    if manifest["version"] != "2.5.8" or manifest["dependencies"]["i18next"] != "^23.5.1":
        raise ValueError("Unexpected upstream package manifest.")
    manifest["version"] = "2.5.8-openfate.1"
    manifest["dependencies"]["i18next"] = "26.7.2"
    files["package/package.json"] = (json.dumps(manifest, ensure_ascii=False, indent=2) + "\n").encode()
    return files


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--verify", action="store_true", help="Compare every file with the committed archive.")
    args = parser.parse_args()
    files = rebuild()
    if args.verify:
        if members(TARGET.read_bytes()) != files:
            raise SystemExit("Vendor archive contents differ.")
        print(f"Verified {len(files)} upstream files including the amended npm manifest.")
    else:
        TARGET.parent.mkdir(parents=True, exist_ok=True)
        with TARGET.open("wb") as output, gzip.GzipFile(filename="", fileobj=output, mode="wb", mtime=0) as gz:
            with tarfile.open(fileobj=gz, mode="w") as package:
                for name, content in sorted(files.items()):
                    entry = tarfile.TarInfo(name)
                    entry.size = len(content)
                    entry.mode = 0o644
                    package.addfile(entry, io.BytesIO(content))
        print(TARGET.name)
