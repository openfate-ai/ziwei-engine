"""Write or verify the unchanged iztro runtime and license used by the public SDK."""

import argparse
import base64
import hashlib
import io
import tarfile
import urllib.request
from pathlib import Path, PurePosixPath

SOURCE = "https://registry.npmjs.org/iztro/-/iztro-2.5.8.tgz"
SHA512 = "kgyyvxdSEvgJxi6zvHpvzGbXZLGXCdhTHYK2Pe/sRdBIQ7RfCArvupmg2ChUMQCSQGomW7XCI0gWwUuKJwPENg=="
TARGET = Path(__file__).resolve().parents[1] / "vendor" / "iztro"


def runtime_files():
    with urllib.request.urlopen(SOURCE, timeout=45) as response:
        original = response.read()
    if base64.b64encode(hashlib.sha512(original).digest()).decode() != SHA512:
        raise ValueError("The upstream package does not match its published npm integrity.")
    result = {}
    with tarfile.open(fileobj=io.BytesIO(original), mode="r:gz") as source:
        for entry in source:
            parts = PurePosixPath(entry.name).parts
            if not entry.isfile() or not parts or parts[0] != "package" or ".." in parts:
                continue
            path = Path(*parts[1:])
            if path == Path("LICENSE") or (path.parts[0] == "lib" and path.suffix in {".js", ".json"}):
                result[path] = source.extractfile(entry).read()
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--verify", action="store_true", help="Check every file against upstream.")
    args = parser.parse_args()
    expected = runtime_files()
    if args.verify:
        actual = {p.relative_to(TARGET): p.read_bytes() for p in TARGET.rglob("*") if p.is_file()}
        if actual != expected:
            raise SystemExit("The packaged iztro runtime differs from upstream.")
        print(f"Verified all {len(expected)} runtime and license files against iztro 2.5.8.")
    else:
        for path, data in expected.items():
            destination = TARGET / path
            destination.parent.mkdir(parents=True, exist_ok=True)
            destination.write_bytes(data)
