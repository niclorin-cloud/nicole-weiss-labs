"""Regenerates prd-prompt.md from the skill, so the two cannot drift. Run: python3 universal/build.py"""
import pathlib, re

root = pathlib.Path(__file__).resolve().parent.parent
skill = root / "skills" / "prd"
body = re.sub(r"\A---\n.*?\n---\n", "", (skill / "SKILL.md").read_text(), flags=re.S).strip()
refs = ["surface-map", "precedent-check", "non-happy-path-checklist", "object-walk", "lessons-register"]

out = [
    "# PRD Writer: universal system prompt",
    "Paste this whole file as a system prompt or first message in any LLM chat. It is self-contained. "
    "If you cannot browse or call tools, ask the user to paste in what you need, and never pretend to have searched. "
    "Where the text says `references/<name>.md`, use the appendix of the same name below.",
    "---",
    body,
]
for name in refs:
    out += ["---", f"## Appendix: references/{name}.md", (skill / "references" / f"{name}.md").read_text().strip()]
(root / "universal" / "prd-prompt.md").write_text("\n\n".join(out) + "\n")
