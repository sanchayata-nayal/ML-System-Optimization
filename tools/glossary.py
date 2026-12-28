"""Build a browsable Markdown glossary from the lesson's own terms."""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def render(session):
    if not re.fullmatch(r"CS\d{2}", session):
        raise ValueError("Use a session ID like CS02")
    source = ROOT / "lessons" / (session + ".json")
    doc = json.loads(source.read_text(encoding="utf-8"))
    words = doc["glossary"]
    result = [f"# {doc['subject']} · {doc['code']} glossary", "",
              f"{len(words)} terms for the interactive lesson", "",
              "In the lesson, select **Glossary** to search or choose a term under the setup. "
              "Close it to return to the same question.", ""]
    sections = {}
    for term in sorted(words, key=str.casefold):
        sections.setdefault(term[0].upper(), []).append(term)
    result.extend([" · ".join(f"[{letter}](#{letter.lower()})" for letter in sections), ""])
    for letter, terms in sections.items():
        result.extend([f"## {letter}", ""])
        for term in terms:
            result.extend([f"**{term}**", "", words[term], ""])
    return "\n".join(result)


if __name__ == "__main__":
    session = sys.argv[1] if len(sys.argv) > 1 else "CS02"
    content = render(session)
    (ROOT / "course" / f"{session}_Glossary.md").write_bytes(content.encode("utf-8"))

