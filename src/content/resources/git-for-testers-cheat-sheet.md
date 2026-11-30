---
title: "Git and GitHub for Testers Cheat Sheet"
description: "The Git commands and pull request workflow you need to keep your automation framework in GitHub like a developer."
type: "Cheat sheet"
access: "free"
topic: "Automation"
---

## One-time setup

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
```

## Start or get a project

```bash
git init                                  # make the current folder a repo
git clone https://github.com/org/repo.git # copy an existing repo
```

## Daily workflow

```bash
git status                          # what changed
git switch -c feature/login-tests   # new branch for your work
git add tests/login.spec.ts         # stage a file (git add . for everything)
git commit -m "Add login negative tests"
git push -u origin feature/login-tests
# open a pull request on GitHub, get it reviewed, merge
git switch main && git pull         # get the latest main
```

## Look around

```bash
git log --oneline --graph -15       # recent history
git diff                            # unstaged changes
git diff --staged                   # staged changes
git show <commit>                   # one commit
git blame tests/cart.spec.ts        # who changed each line
```

## Undo safely

| Situation | Command |
| --- | --- |
| Discard changes in a file | `git restore file` |
| Unstage a file | `git restore --staged file` |
| Fix the last commit message (not pushed) | `git commit --amend` |
| Undo a pushed commit | `git revert <commit>` (makes a new commit) |
| Park work for later | `git stash` then `git stash pop` |

Avoid `git push --force` on shared branches.

## Keep your branch up to date

```bash
git fetch origin
git merge origin/main        # or: git rebase origin/main (only on your own branch)
# fix conflicts: edit files, remove <<<< ==== >>>> markers
git add . && git commit
```

## .gitignore for test projects

```text
node_modules/
target/
test-results/
playwright-report/
allure-results/
screenshots/
.env
*.log
```

Never commit passwords, tokens or `.env` files. If you did, rotate the secret: deleting the file later does not remove it from history.

## Good commit messages

- Present tense, what and why: "Add retry to flaky checkout test until #412 is fixed"
- One logical change per commit
- Reference the ticket: "JIRA-231: cover coupon expiry rules"

## Pull request checklist for test code

- [ ] Tests pass locally and in CI
- [ ] No `sleep`, no hard-coded environments or credentials
- [ ] New page objects and helpers follow the framework's naming
- [ ] Test names describe behaviour
- [ ] Screenshots or report link added for reviewers

## Branching models in one line

- **GitHub flow:** short-lived feature branches merged into `main` through pull requests (most teams)
- **Git flow:** `develop`, `release/*`, `hotfix/*` branches (older, release-heavy teams)
- **Trunk-based:** tiny changes merged to `main` many times a day behind feature flags
