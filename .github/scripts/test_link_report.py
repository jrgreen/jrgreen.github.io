"""Exercise the link policy without making network requests."""

import io
import unittest
from contextlib import redirect_stdout

from link_report import check


def report(*issues):
    items = [{"url": url, "status": status} for url, status in issues]
    timeouts = sum(item["status"]["text"] == "Timeout" for item in items)
    return {
        "total": 1 + len(items),
        "successful": 1,
        "excludes": 0,
        "unsupported": 0,
        "timeouts": timeouts,
        "errors": len(items) - timeouts,
        "fail_map": {"page.md": items} if items else {},
    }


class LinkReportTest(unittest.TestCase):
    def setUp(self):
        self.output = io.StringIO()
        self.enterContext(redirect_stdout(self.output))

    def test_healthy(self):
        self.assertEqual(check(report(), 0), (0, 0))

    def test_temporary_external_failures(self):
        issues = [("https://example.org/slow", {"text": "Timeout"})]
        for code in (408, 429, 500, 502, 503, 504):
            issues.append((f"https://example.org/{code}", {"code": code, "text": "Failed"}))
        self.assertEqual(check(report(*issues), 2), (7, 0))
        self.assertIn("::warning::page.md", self.output.getvalue())

    def test_outage_does_not_mask_broken_links(self):
        issues = report(
            ("https://example.org/slow", {"text": "Timeout"}),
            ("https://example.org/missing", {"code": 404, "text": "Not Found"}),
            ("https://example.org/gone", {"code": 410, "text": "Gone"}),
            ("https://example.org/other", {"text": "Failed"}),
            ("file:///missing.html", {"text": "Failed"}),
            ("https://jasonrgreen.net/research/", {"code": 503, "text": "Unavailable"}),
            ("https://jrgreen.github.io/", {"text": "Timeout"}),
        )
        self.assertEqual(check(issues, 2), (1, 6))
        self.assertIn("::error::page.md", self.output.getvalue())

    def test_checker_errors_and_incomplete_reports_fail(self):
        for code in (1, 2, 3):
            with self.assertRaises(ValueError):
                check(report(), code)
        incomplete = report(("https://example.org/", {"text": "Timeout"}))
        incomplete["errors"] += 1
        with self.assertRaises(ValueError):
            check(incomplete, 2)


if __name__ == "__main__":
    unittest.main()
