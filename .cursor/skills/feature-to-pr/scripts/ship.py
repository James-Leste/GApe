#!/usr/bin/env python3
"""Commit, push and open pull requests for the feature-to-pr skill.

Acts on the git checkout in the current directory. The GitHub token is read
from the `origin` URL, sent only to GitHub, and removed from all output.
"""

import argparse
import json
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

BASE = "main"
CREDIT = re.compile(
    r"^\s*(co-authored-by:|(generated|made|created) (with|by)\b)", re.I | re.M
)


def remote():
    url = subprocess.run(
        ["git", "remote", "get-url", "origin"], capture_output=True, text=True
    ).stdout.strip()
    match = re.match(r"https://(?:([^@/]+)@)?github\.com/([^/]+/[^/]+?)(?:\.git)?/?$", url)
    if not match:
        sys.exit("error: origin is not an https://github.com URL")
    credentials, repo = match.groups()
    return (credentials or "").split(":")[-1], repo


TOKEN, REPO = remote()


def redact(text):
    text = re.sub(r"//[^@\s/]+@", "//***@", text)
    return text.replace(TOKEN, "***") if TOKEN else text


def git(*args, stdin=None):
    result = subprocess.run(
        ["git", *args], capture_output=True, text=True, input=stdin
    )
    if result.returncode:
        sys.exit(redact(f"error: git {args[0]} failed\n{result.stderr or result.stdout}"))
    return result.stdout.strip()


def api(path, data=None):
    if not TOKEN:
        sys.exit("error: the origin URL has no token")
    request = urllib.request.Request(
        f"https://api.github.com/repos/{REPO}{path}",
        data=json.dumps(data).encode() if data else None,
        headers={
            "Authorization": f"Bearer {TOKEN}",
            "Accept": "application/vnd.github+json",
        },
    )
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            return json.load(response)
    except urllib.error.HTTPError as error:
        sys.exit(redact(f"error: GitHub answered {error.code}\n{error.read().decode()[:500]}"))
    except urllib.error.URLError as error:
        sys.exit(redact(f"error: could not reach GitHub: {error.reason}"))


def current_branch():
    return git("branch", "--show-current") or sys.exit("error: not on a branch")


def feature_branch():
    branch = current_branch()
    if branch == BASE:
        sys.exit(f"error: run this from the worktree, not from {BASE}")
    return branch


def commit(args):
    """Turn the staged files into the branch's single commit on top of main."""
    message = args.message or Path(args.file).read_text()
    if CREDIT.search(message):
        sys.exit("error: the message contains a credit line")
    git("fetch", "-q", "origin", BASE)
    parent = git("merge-base", "HEAD", f"origin/{BASE}")
    if current_branch() == BASE and not (
        git("rev-parse", "HEAD") == git("rev-parse", f"origin/{BASE}")
    ):
        sys.exit(f"error: local {BASE} differs from origin/{BASE}")
    tree = git("write-tree")
    if tree == git("rev-parse", f"{parent}^{{tree}}"):
        sys.exit("error: nothing staged")
    # `git commit` adds a credit line here, so build the commit directly.
    sha = git("commit-tree", tree, "-p", parent, stdin=message.strip() + "\n")
    git("reset", "-q", "--soft", sha)
    print(git("show", "--stat", "--format=%h %an%n%n%B", "HEAD"))
    left = git("status", "--short")
    print(f"\nnot committed:\n{left}" if left else "\nworking tree clean")


def push(_args=None):
    branch = current_branch()
    options = [] if branch == BASE else ["--force-with-lease", "-u"]
    git("push", "-q", *options, "origin", branch)
    print(f"pushed {branch} at {git('rev-parse', '--short', 'HEAD')}")


def next_number(_args):
    # Issues and pull requests share one number sequence.
    latest = api("/issues?state=all&sort=created&direction=desc&per_page=1")
    print(latest[0]["number"] + 1 if latest else 1)


def publish(args):
    """Push the branch, then open its pull request unless one is already open."""
    branch = feature_branch()
    body = Path(args.body).read_text()
    if CREDIT.search(body):
        sys.exit("error: the body contains a credit line")
    push()
    owner = REPO.split("/")[0]
    found = api(f"/pulls?state=open&head={owner}:{branch}")
    pull = found[0] if found else api(
        "/pulls", {"title": args.title, "head": branch, "base": BASE, "body": body}
    )
    print(("updated " if found else "opened ") + pull["html_url"])
    if pull["number"] != args.expect:
        sys.exit(
            f"error: the number is #{pull['number']}, not #{args.expect}. "
            "Correct the doc, commit and publish again."
        )


def checks(args):
    feature_branch()
    sha = git("rev-parse", "HEAD")
    deadline = time.time() + args.timeout
    while True:
        status = api(f"/commits/{sha}/status")
        if status["statuses"] and status["state"] != "pending":
            break
        if time.time() > deadline:
            sys.exit("error: checks are still pending")
        time.sleep(15)
    for item in status["statuses"]:
        print(f"{item['context']}: {item['state']} - {item['description']}")
    if status["state"] != "success":
        sys.exit(1)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)

    command = commands.add_parser("commit", help="commit the staged files")
    source = command.add_mutually_exclusive_group(required=True)
    source.add_argument("-m", "--message")
    source.add_argument("-F", "--file")
    command.set_defaults(run=commit)

    command = commands.add_parser("push", help="push the current branch")
    command.set_defaults(run=push)

    command = commands.add_parser("next", help="print the next pull request number")
    command.set_defaults(run=next_number)

    command = commands.add_parser("publish", help="push and open the pull request")
    command.add_argument("--title", required=True)
    command.add_argument("--body", required=True, help="file with the description")
    command.add_argument("--expect", required=True, type=int, help="number in the doc")
    command.set_defaults(run=publish)

    command = commands.add_parser("checks", help="wait for the checks to finish")
    command.add_argument("--timeout", type=int, default=300, help="seconds")
    command.set_defaults(run=checks)

    args = parser.parse_args()
    args.run(args)


if __name__ == "__main__":
    main()
