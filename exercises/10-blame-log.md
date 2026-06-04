# Exercise 10 — Blame & Log Search: find who changed what

> **Scenario:** A bug appeared in `formatPrice()` and you need to find who introduced it and when. You have hundreds of commits. These commands let you search history like a detective.

## Goal
Use `git blame` and advanced `git log` to trace changes, find regressions, and understand code history.

---

## 10.1 git blame — who wrote this line?

> **READ** — see the last commit that touched each line of a file.

```bash
git blame src/utils.js
```

Output:
```
b6c4646 (Kevin  2024-03-01 14:22) function formatPrice(amount) {
b6c4646 (Kevin  2024-03-01 14:22)   return `$${amount.toFixed(0)}`;
8476fe0 (Kevin  2024-02-28 09:11) }
```

Each line shows: `SHA  (author  date)  code`

Useful flags:
```bash
git blame -L 5,12 src/utils.js     # blame only lines 5–12
git blame -C src/utils.js          # blame across renames/moves
```

---

## 10.2 Practice: find the bug with blame

> **DO** — use blame to find who changed `formatPrice`.

```bash
git switch practice/find-the-bug
git blame src/utils.js
```

Find the line with `toFixed` — the SHA on that line is the commit that introduced the bug. Then inspect it:

```bash
git show <sha>
```

---

## 10.3 Search log by author

> **READ** — filter commits by who made them.

```bash
git log --oneline --author="Kevin"
```

Partial matches work — no need for the full name or email.

---

## 10.4 Search log by message

> **READ** — find commits by keyword in the message.

```bash
git log --oneline --grep="formatPrice"
git log --oneline --grep="fix"
```

Case-sensitive by default. Add `-i` to ignore case:
```bash
git log --oneline --grep="fix" -i
```

---

## 10.5 Search log by content change (pickaxe)

> **READ** — find commits that added or removed a specific string.

```bash
git log --oneline -S "toFixed"
```

`-S` finds commits where the number of occurrences of the string changed — meaning it was added or removed. More powerful than `--grep` for tracking when a piece of code appeared.

---

## 10.6 Inspect changes with -p

> **READ** — see the full diff for each commit, not just the message.

```bash
git log -p                    # full patch per commit
git log -p src/utils.js       # patches for one file only
```

Example output:
```
commit 3c4b1a2
Author: Kevin ...
Date:   ...

    fix: correct formatPrice rounding

diff --git a/src/utils.js b/src/utils.js
@@ -2,1 +2,1 @@
-  return `$${amount.toFixed(0)}`;
+  return `$${amount.toFixed(2)}`;
```

Pair with `-S` to find the commit, then `-p` to read the full diff.

---

## 10.7 Search log by date and file

> **READ** — narrow down by time or path.

```bash
git log --oneline --since="2 weeks ago"
git log --oneline --until="2024-01-01"

# log for a specific file only
git log --oneline -- src/utils.js
```

Combine filters freely:
```bash
git log --oneline --author="Kevin" --since="1 month ago" -- src/utils.js
```

---

## Challenge

> **DO** — complete all steps.

- [ ] Run `git blame src/utils.js` — find the line with `toFixed`
- [ ] Copy the SHA from that line and run `git show <sha>` — read the diff
- [ ] Run `git log --oneline --grep="formatPrice"` — find all commits that mention it
- [ ] Run `git log --oneline -S "toFixed"` — find commits that changed the `toFixed` call
- [ ] Run `git log --oneline --author="Kevin" -- src/utils.js` — see your own changes to that file
- [ ] Combine: `git log --oneline --since="3 months ago" -- src/`
- [ ] Run `git grep "toFixed" -- src/` — find every file that currently contains it
- [ ] Run `git grep -n "formatPrice"` — find it with line numbers

---

## 10.8 git grep — search file contents

> **READ** — search what's in the files right now, not the history.

```bash
git grep "toFixed"              # find all tracked files containing "toFixed"
git grep -n "formatPrice"       # same, with line numbers
git grep "toFixed" main         # search in a specific branch without switching
```

`git grep` vs `git log -S`:
- `git grep` — searches **current file contents** (what's there now)
- `git log -S` — searches **commit history** (when was it added/removed)

---

## Key Concepts

> **READ** — review before finishing.

| Command | What it does |
|---|---|
| `git blame <file>` | Show last commit per line |
| `git blame -L N,M <file>` | Blame only lines N through M |
| `git log --author="name"` | Filter commits by author |
| `git log --grep="text"` | Filter commits by message keyword |
| `git log -S "string"` | Find commits that added/removed a string |
| `git log --since / --until` | Filter by date |
| `git log -- <file>` | Show history for a specific file |
| `git grep "text"` | Search current file contents across tracked files |
| `git grep -n "text"` | Same, with line numbers |
| `git grep "text" <branch>` | Search in a specific branch |
