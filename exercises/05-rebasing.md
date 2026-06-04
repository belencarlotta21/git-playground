# Exercise 5 — Rebasing: rebase, interactive rebase

> **Scenario:** The `feature/user-profiles` branch fell behind while main moved forward. Before it can merge cleanly, it needs to be rebased — replayed on top of the latest main. Your tech lead wants linear history, no merge commits.

## Goal
Rewrite history to produce clean, linear commit chains.

---

## 5.1 What rebase does

> **READ** — understand how rebase differs from merge before running any commands.

Instead of merging (adding a merge commit), rebase *replays* your commits on top of another branch.

```
Before rebase:
  A───B───C             ◄── main
       \
        D───E           ◄── feature/user-profiles (HEAD)

Step by step (git switch feature/user-profiles && git rebase main):
  1. Find common ancestor (B)
  2. Save D and E as patches
  3. Reset feature to tip of main (C)
  4. Re-apply patches one by one

After rebase:
  A───B───C             ◄── main
           \
            D'──E'      ◄── feature/user-profiles (HEAD)
```

`D'` and `E'` are new commits — same changes, new SHAs.

Merge vs Rebase — same result, different history shape:
```
Merge:                        Rebase (after fast-forward merge):
  A─B─C─────M  ◄ main          A─B─C─D'─E'  ◄ main
      \     /
       D───E
```

---

## 5.2 Basic rebase

> **DO** — rebase the pre-built feature branch onto main.

```bash
git fetch origin
git switch feature/user-profiles
git rebase main                   # replay feature commits onto main tip
```

If conflicts arise during rebase:
```bash
# 1. Resolve the conflict in the file
# 2. Stage the fix
git add <file>
# 3. Continue (do NOT run git commit)
git rebase --continue

# Or abort entirely
git rebase --abort
```

After rebase, merge into main is a fast-forward:
```bash
git switch main
git merge feature/user-profiles       # clean, linear history
```

---

## 5.3 Interactive rebase — clean up commits

> **READ** — understand the commands before using them in 4.4.

`rebase -i` lets you edit, squash, reorder, or drop commits before sharing.

```bash
git rebase -i HEAD~3    # edit last 3 commits
```

Opens editor with:
```
pick a1b2c3 first commit
pick d4e5f6 second commit
pick 7g8h9i third commit
```

**Commands (replace `pick`):**

| Command | Short | Action |
|---------|-------|--------|
| `pick` | `p` | keep commit as-is |
| `reword` | `r` | keep but edit message |
| `edit` | `e` | pause to amend commit |
| `squash` | `s` | meld into previous commit |
| `fixup` | `f` | squash, discard this message |
| `drop` | `d` | delete commit entirely |
| `reorder` | — | cut/paste lines to reorder |

---

## 5.4 Practice: squash WIP commits

> **DO** — create messy commits then clean them up with interactive rebase.

```bash
git switch -c practice/squash-me
# Make 3 small "wip" commits on src/utils.js
echo "// change 1" >> src/utils.js && git add . && git commit -m "wip 1"
echo "// change 2" >> src/utils.js && git add . && git commit -m "wip 2"
echo "// change 3" >> src/utils.js && git add . && git commit -m "wip 3"
```

History before squash:
```
* c3d0912 (HEAD -> practice/squash-me) wip 3
* b2e9801 wip 2
* a1f8700 wip 1
* 9701bf8 (main) docs: update exercises
```

```bash
# Now squash into one clean commit
git rebase -i HEAD~3
# Change second and third `pick` to `squash`
# Save, then write a proper commit message
```

History after squash:
```
* f9a1b2c (HEAD -> practice/squash-me) feat: update utils with three changes
* 9701bf8 (main) docs: update exercises
```

---

## 5.5 Rebase onto a different base

> **READ** — advanced use case, read but don't run yet.

```bash
# Move feature/search commits from an old base to main
git rebase --onto main old-base feature/search
```

```
Before:
  A───B───C         ◄── main
   \
    X───Y           ◄── old-base
         \
          D───E     ◄── feature/search (HEAD)

After: git rebase --onto main old-base feature/search
  A───B───C         ◄── main
           \
            D'──E'  ◄── feature/search (HEAD)
```

---

## When NOT to rebase

> **READ** — important rule, memorize this.

**Never rebase commits that have been pushed to a shared branch.**
Rebase rewrites SHAs — it will break history for everyone else on that branch.

```
If teammate pulled D───E and you rebase to D'──E':
  Their repo:  ... D───E          (old SHAs)
  Your repo:   ... D'──E'         (new SHAs)
  → diverged, painful to reconcile
```

Safe to rebase:
- Local-only branches
- Your own feature branch that only you push to

---

## Challenge

> **DO** — complete all steps before moving to exercise 5.

- [ ] After finishing 5.2, merge `feature/user-profiles` into main: `git switch main && git merge feature/user-profiles` — confirm it fast-forwards (no merge commit)
- [ ] Create a new branch with 5 commits: 1 real change, then 2 `fixup!` corrections for it, then 2 more real changes
- [ ] Run `git rebase -i HEAD~5` — use `fixup` for the correction commits, `reword` to improve the first commit message
- [ ] Run `git log --oneline` — verify 3 clean commits remain
