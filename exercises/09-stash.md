# Exercise 9 — Stash: save work without committing

> **Scenario:** You're mid-feature when your tech lead asks you to fix an urgent bug on `main`. Your changes aren't ready to commit. Stash saves them, lets you switch context, then brings them back.

## Goal
Use stash to temporarily shelve and restore uncommitted changes.

```
Working tree (dirty)  ──► git stash  ──► Stash stack (safe)
Stash stack           ──► git stash pop  ──► Working tree (restored)
```

---

## 9.1 Basic stash

> **READ** — the core workflow.

```bash
git stash           # save all uncommitted changes (tracked files)
git stash pop       # restore the latest stash and remove it from the stack
git stash list      # see all stashed entries
```

Stash is a stack — last in, first out:
```
stash@{0}  ← most recent (pop restores this one)
stash@{1}
stash@{2}  ← oldest
```

---

## 9.2 Stash with a message

> **READ** — label your stashes so you know what's in them.

```bash
git stash push -m "wip: half-done greet function"
```

Without a message, stash entries are named after the last commit, which gets confusing fast when you have several.

---

## 9.3 Practice: stash and switch

> **DO** — simulate the interrupted-work scenario.

```bash
# Start on feature/greeting with some uncommitted edits to app.js
git switch feature/greeting
# Make a small edit to src/app.js (don't commit it)

# Stash the work
git stash push -m "wip: greeting edits"

# Switch to main cleanly
git switch main

# Verify your edits are gone
cat src/app.js

# Go back and restore
git switch feature/greeting
git stash pop

# Verify they're back
cat src/app.js
```

---

## 9.4 Apply vs Pop

> **READ** — know the difference.

```bash
git stash pop      # restore + remove from stack (most common)
git stash apply    # restore but KEEP in the stack (useful if you want to apply to multiple branches)
```

---

## 9.5 Stash specific files

> **READ** — stash only part of your changes.

```bash
git stash push -m "only app changes" src/app.js
```

Useful when you have changes in multiple files but only want to stash some of them.

---

## 9.6 Drop and clear

> **READ** — clean up old stashes.

```bash
git stash drop stash@{0}   # remove one entry
git stash clear             # remove all stashes
```

---

## Challenge

> **DO** — complete all steps.

- [ ] Make three separate edits to `src/app.js`, stashing each with its own message
- [ ] Run `git stash list` — see all three entries
- [ ] Run `git stash drop stash@{1}` — remove the middle one
- [ ] Run `git stash clear` to clean up

---

## Key Concepts

> **READ** — review before finishing.

| Command | What it does |
|---|---|
| `git stash push -m "msg"` | Save uncommitted changes with a label |
| `git stash list` | Show all stashed entries |
| `git stash pop` | Restore latest stash and remove it |
| `git stash apply` | Restore latest stash but keep it in the stack |
| `git stash drop stash@{N}` | Delete a specific stash entry |
| `git stash clear` | Delete all stashes |
