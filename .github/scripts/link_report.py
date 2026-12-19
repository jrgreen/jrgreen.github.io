"""Classify Lychee 0.14 results after its normal HTTP retries."""

import json
import os
import sys
from pathlib import Path
from urllib.parse import urlsplit

SITE_HOSTS = {"jasonrgreen.net", "www.jasonrgreen.net", "jrgreen.github.io"}
TEMPORARY_HTTP = {408, 429, 500, 502, 503, 504}


def temporary_outage(url, status):
    target = urlsplit(url)
    if target.scheme not in {"http", "https"} or not target.hostname:
        return False
    if target.hostname.rstrip(".") in SITE_HOSTS:
        return False
    code = status.get("code")
    return code in TEMPORARY_HTTP or (code is None and status["text"] == "Timeout")


def check(report, exit_code):
    # Lychee returns 2 for link failures. Never waive tool or configuration errors.
    failures = [(src, item) for src, items in report["fail_map"].items() for item in items]
    passed = report["successful"] + report["excludes"] + report["unsupported"]
    if (
        exit_code != (2 if failures else 0)
        or report["total"] == 0
        or report["total"] != passed + len(failures)
        or len(failures) != report["errors"] + report["timeouts"]
    ):
        raise ValueError("Incomplete Lychee results or unexpected exit code")

    errors = 0
    for source, item in failures:
        url, status = item["url"], item["status"]
        warning = temporary_outage(url, status)
        if not warning:
            errors += 1
        message = f'{source} — {url} — {status["text"]}'
        # Keep a URL or filename from injecting a second workflow command.
        message = message.replace("%", "%25").replace("\r", "%0D").replace("\n", "%0A")
        print(f"::{'warning' if warning else 'error'}::{message}")
    return len(failures) - errors, errors


if __name__ == "__main__":
    report = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    warnings, errors = check(report, int(os.environ["lychee_exit_code"]))
    with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as summary:
        print(f'{report["total"]} links checked · {warnings} temporary external outages · {errors} errors', file=summary)
    sys.exit(1 if errors else 0)
