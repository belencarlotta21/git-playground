# Exercise 2 — Basics: add, commit, status, log

> **Scenario:** First day on the job. Your manager says "make a small tweak to the app and ship it." Time to learn how git tracks your work.

## Goal
Understand the working tree → staging area → repository flow.

```
┌──────────────┐              ┌──────────────┐              ┌──────────────┐
│ Working Tree │──git add────►│ Staging Area │──git commit─►│  Repository  │
│ (files/disk) │              │   (index)    │              │  (history)   │
└──────────────┘              └──────────────┘              └──────────────┘
```

When you edit files, you're packing a shipment. `git add` is choosing which items go into the box — you don't have to pack everything, just what belongs together. `git commit` seals the box and writes a label on it. (`git push` loads it onto a truck and sends it down the road to the rest of the team — that's Exercise 1.)

---

## 2.1 Inspect the current state

> **READ** — run these commands and observe the output. No changes needed yet.

```bash
git status
```

You'll see:
- **Untracked files** — git knows nothing about them yet
- **Changes not staged** — tracked files with unsaved edits
- **Changes to be committed** — staged, ready to commit

---

## 2.2 Stage a file

> **DO** — make one edit, then stage it.

Open `src/app.js` and update the startup message in `main()`:
```js
// change this:
console.log("App is running!");
// to something like:
console.log("App is up! Ready.");
```

Then stage it and watch `git status` change:
```bash
git status                  # shows app.js as "modified" (not staged)
git add src/app.js          # stage it
git status                  # now shows app.js under "Changes to be committed"
```

Stage only part of a file (useful for clean commits):
```bash
git add -p src/app.js       # review each hunk, press y/n
```

What staging looks like:
```
Working Tree          Staging Area         Repository
─────────────         ────────────         ──────────
app.js (edited)  ──► app.js (staged)      (unchanged)
utils.js         ──► (not staged)         (unchanged)
```

---

## 2.3 Write a good commit

> **DO** — commit the staged change.

```bash
git commit -m "feat: describe what and why in one line"
```

**Rules for good commit messages:**
- Present tense, imperative mood: "add", not "added" or "adds"
- Under 72 characters for the subject
- Use a body (blank line after subject) for complex changes

Multi-line commit:
```bash
git commit
# opens $EDITOR — write subject, blank line, then body
```

---

## 2.4 Explore history

> **READ** — run any of these to understand what they show.

```bash
git log                          # full log
git log --oneline                # compact
git log --oneline --graph --all  # visual with branches
git log -p                       # log + patch (diff) per commit
git log --stat                   # log + file change summary
git show HEAD                    # inspect latest commit
git show <sha>                   # inspect any commit
```

Example output of `git log --oneline --graph --all`:
```
* 3f2a1c9 (HEAD -> main) feat: update greeting message
* 9701bf8 feat: add initial source files
* 9ccd531 Initial commit
```

---

## 2.5 Diff before staging

> **READ** — understand which diff command shows what.

```
┌──────────────┐              ┌──────────────┐              ┌──────────────┐
│ Working Tree │◄─git diff───►│ Staging Area │◄─git diff───►│  Repository  │
│              │              │              │   --staged   │  (HEAD)      │
└──────────────┘              └──────────────┘              └──────────────┘
        │                                                           │
        └──────────────────── git diff HEAD ───────────────────────┘
```

```bash
git diff                       # working tree vs staging area
git diff --staged              # staging area vs last commit
git diff HEAD                  # working tree vs last commit
```

---

## Challenge

> **DO** — complete all steps before moving to exercise 2.

- [ ] Edit `src/utils.js` (add a comment or change a value)
- [ ] Edit `src/app.js` (change a string in `main()`)
- [ ] Stage only `src/utils.js`
- [ ] Commit it with a descriptive message
- [ ] Stage and commit `src/app.js` separately
- [ ] Run `git log --oneline` — verify you see two new commits

---

## Key Concepts

> **READ** — review before moving on.

| Area | Description |
|------|-------------|
| Working tree | Files on disk |
| Staging area (index) | Snapshot prepared for next commit |
| Repository | Committed history |
