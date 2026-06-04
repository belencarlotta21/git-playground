# Exercise 1 — Remotes: clone, fetch & origin

> **Scenario:** A teammate shares a repo link. You clone it, make changes, and need to stay in sync as others push new commits. This is how git works in a team.

## Goal
Understand what a remote is, what `origin` means, and how to sync your local repo with it.

```
Your machine                        GitHub / remote server
────────────────────                ──────────────────────
main                ◄── fetch ───   origin/main
```

---

## 1.1 Clone a repo

> **READ** — cloning is how you get a remote repo onto your machine.

```bash
git clone <url>
```

This does three things at once:
- Downloads the full repo history
- Creates a remote called `origin` pointing to that URL
- Checks out the default branch

`origin` is just a name — a shortcut for the URL you cloned from. You can see it with:

```bash
git remote -v
```

---

## 1.2 What origin/main means

> **READ** — understand the two copies of main.

After cloning you have two versions of `main`:

```
main          ← your local branch (moves when you commit)
origin/main   ← snapshot of the remote (updates when you fetch)
```

`origin/main` is a read-only reference. It does not update automatically — only `git fetch` moves it.

---

## 1.3 Fetch — see what changed remotely

> **READ** — fetch downloads changes without touching your work.

```bash
git fetch origin
```

This updates `origin/main` to match the remote, but leaves your local `main` untouched. Safe to run anytime.

After fetching you can inspect what came in:
```bash
git log main..origin/main --oneline
```

---

## Key Concepts

> **READ** — review before finishing.

| Term | Meaning |
|---|---|
| remote | Another copy of the repo (usually on GitHub) |
| origin | The conventional name for the remote you cloned from |
| `origin/main` | Local snapshot of remote main — updates on fetch |
| `git fetch` | Download remote changes, don't apply them |
| `git pull` | Fetch + merge into current branch |
