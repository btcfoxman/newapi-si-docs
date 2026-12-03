import json
import re
from pathlib import Path
from typing import Any

def read_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def write_text(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")


def write_json(path: Path, value: Any, pretty: bool = True) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    if pretty:
        payload = json.dumps(value, ensure_ascii=False, indent=2) + "\n"
    else:
        payload = json.dumps(value, ensure_ascii=False, separators=(",", ":")) + "\n"
    path.write_text(payload, encoding="utf-8")


def slugify(value: str) -> str:
    value = value.strip().lower()
    value = re.sub(r"\[\[\s*keep[-_ ]*\d+\s*\]\]", "", value, flags=re.IGNORECASE)
    value = re.sub(r"%5b%5b\s*keep[-_ ]*\d+\s*%5d%5d", "", value, flags=re.IGNORECASE)
    value = re.sub(r"[^a-z0-9/_-]+", "-", value)
    value = re.sub(r"-{2,}", "-", value).strip("-")
    return value or "item"
