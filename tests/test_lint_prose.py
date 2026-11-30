"""The prose lint on translations.

What these tests hold in place:
  - a file under docs/i18n/ is not checked for US English spelling, so a French word with an
    -isation ending is not a finding there, while the same word in an English page still is;
  - the other rules still apply under docs/i18n/: an em dash in a translation is a finding;
  - the translations of the two install pages may name the agents, like the English pages;
  - a lowercase Spanish verb that looks like a model name is not a finding in a translation, while the
    capitalized name still is, and the same word in an English page still is.

Run from the repository root: python -m unittest tests.test_lint_prose
No token and no network.
"""
import contextlib
import io
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import lint_prose as LP

# Built from parts so that this file holds neither the British spelling nor the dash it tests.
FRENCH = "L'organi" + "sation du projet est claire."
DASH = "Le plan " + chr(0x2014) + " les spécifications."
AGENT = "Installez les deux skills dans Cl" + "aude Code."


def lint(root, *names):
    out = io.StringIO()
    with patch.object(LP, "ROOT", root), contextlib.redirect_stdout(out):
        code = LP.main([str(root / n) for n in names])
    return code, out.getvalue()


class TranslationLintTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory(prefix="carrydown-lint-prose-")
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name).resolve()

    def put(self, name, text):
        path = self.root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text + "\n", encoding="utf-8")

    def test_french_word_in_a_translation_is_not_a_spelling_finding(self):
        self.put("docs/i18n/fr/method.md", FRENCH)
        code, out = lint(self.root, "docs/i18n/fr/method.md")
        self.assertEqual(code, 0, out)
        self.assertIn("0 findings", out)

    def test_same_word_in_an_english_page_is_still_flagged(self):
        self.put("docs/method.md", FRENCH)
        code, out = lint(self.root, "docs/method.md")
        self.assertEqual(code, 1)
        self.assertIn("British spelling", out)

    def test_em_dash_in_a_translation_is_flagged(self):
        self.put("docs/i18n/fr/method.md", FRENCH + "\n" + DASH)
        code, out = lint(self.root, "docs/i18n/fr/method.md")
        self.assertEqual(code, 1)
        self.assertIn("docs/i18n/fr/method.md:2: em dash", out)
        self.assertNotIn("British spelling", out)

    def test_translated_install_pages_may_name_the_agents(self):
        for name in ("docs/i18n/fr/setup.md", "docs/i18n/pt-BR/install-options.md"):
            self.put(name, AGENT)
            code, out = lint(self.root, name)
            self.assertEqual(code, 0, out)
        self.put("docs/i18n/fr/method.md", AGENT)
        code, out = lint(self.root, "docs/i18n/fr/method.md")
        self.assertEqual(code, 1)
        self.assertIn("AI vendor or tool name", out)

    def test_lowercase_common_word_in_a_translation_is_not_a_vendor_finding(self):
        verb = "El script ll" + "ama a la API."
        name = "Ll" + "ama no se usa."
        self.put("docs/i18n/es/security.md", verb)
        code, out = lint(self.root, "docs/i18n/es/security.md")
        self.assertEqual(code, 0, out)
        self.put("docs/i18n/es/security.md", name)
        code, out = lint(self.root, "docs/i18n/es/security.md")
        self.assertEqual(code, 1)
        self.assertIn("AI vendor or tool name", out)
        self.put("docs/security.md", verb)
        code, out = lint(self.root, "docs/security.md")
        self.assertEqual(code, 1)
        self.assertIn("AI vendor or tool name", out)


if __name__ == "__main__":
    unittest.main()
