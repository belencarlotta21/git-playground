# Exercise 7 — Undoing Things: restore, reset, revert, reflog

> **Scenario:** You've been cleaning up your branch and things went sideways. You unstaged the wrong file, reset too far back, and now commits you needed are gone. Learn how to undo in git — and how to recover from the "unrecoverable."

## Goal
Confidently undo changes at every level: working tree, staging area, commits, and history.

```
┌──────────────┐              ┌──────────────┐              ┌──────────────┐
│ Working Tree │              │ Staging Area │              │  Repository  │
│              │◄─restore─────│              │◄─restore─────│              │
│              │              │   --staged   │              │  --source    │
└──────────────┘              └──────────────┘              └──────────────┘
                                                                    ▲
                                                              reset / revert
```

---

## 7.1 Discard working tree changes

> **READ** — use this when you edited a file and want to throw away the edits.

```bash
git restore <file>          # discard changes to one file
git restore .               # discard all working tree changes
```

> **DO** — try it:

```bash
# Make a change to src/app.js
# Then throw it away:
git restore src/app.js
git status                  # file should be clean again
```

---

## 7.2 Unstage a file

> **READ** — use this when you staged something you didn't mean to.

```bash
git restore --staged <file>   # move file from staging back to working tree
```

> **DO** — try it:

```bash
git add src/app.js            # accidentally stage it
git restore --staged src/app.js   # unstage it
git status                    # back to "not staged"
```

---

## 7.3 Amend the last commit

> **READ** — fix a commit before pushing it.

Two cases: wrong message, or forgot to include a file.

```bash
# Fix the commit message
git commit --amend -m "feat: correct message"

# Add a forgotten file (keep existing message)
git add src/forgot-this.js
git commit --amend --no-edit
```

```
Before amend:
  A───B───C   ◄── HEAD   (C has wrong message or missing file)

After amend:
  A───B───C'  ◄── HEAD   (C' = new commit, same changes + fix, new SHA)
```

Amend rewrites the last commit — never amend commits already pushed to a shared branch.

> **DO** — try it:

```bash
git switch -c practice/amend-me
echo "// change" >> src/utils.js && git add . && git commit -m "wip: typo in mesage"

# Fix the message
git commit --amend -m "feat: add change to utils"

# Now add a forgotten file
echo "// extra" >> src/app.js && git add src/app.js
git commit --amend --no-edit

git log --oneline -1    # one clean commit with both files
git show HEAD           # verify both files are in the commit
```

---

## 7.4 Undo commits with reset

> **READ** — three modes, different amounts of destruction.

```bash
git reset --soft HEAD~1    # undo commit, keep changes staged
git reset HEAD~1           # undo commit, keep changes in working tree (default: --mixed)
git reset --hard HEAD~1    # undo commit AND discard all changes
```

```
Commit history:
  A───B───C   ◄── HEAD

After git reset --soft HEAD~1:
  A───B       ◄── HEAD   (C's changes are staged)

After git reset HEAD~1:
  A───B       ◄── HEAD   (C's changes are in working tree)

After git reset --hard HEAD~1:
  A───B       ◄── HEAD   (C's changes are gone)
```

> **DO** — practice soft reset:

```bash
git switch -c practice/reset-me
# Make a commit
echo "// test" >> src/utils.js && git add . && git commit -m "wip: test commit"

# Undo it but keep the change staged
git reset --soft HEAD~1
git status    # change is staged but commit is gone
```

---

## 7.5 Revert — safe undo for shared branches

> **READ** — use revert instead of reset when commits are already pushed.

```bash
git revert <sha>    # creates a new commit that undoes the target commit
```

```
Before revert:
  A───B───C   ◄── HEAD

After git revert C:
  A───B───C───C'  ◄── HEAD   (C' undoes C's changes)
```

Reset rewrites history — dangerous on shared branches.
Revert adds history — safe on shared branches.

> **DO** — try it:

```bash
# Find a recent commit SHA
git log --oneline -5

# Revert it (creates an undo commit)
git revert <sha> --no-edit
git log --oneline -3    # see the new revert commit
```

---

## 7.6 Reflog — recover from disasters

> **READ** — reflog records everywhere HEAD has been, including resets.

```bash
git reflog              # full HEAD history
git reflog --oneline    # compact version
```

Reflog entries look like:
```
bcb6142 HEAD@{0}  reset: moving to HEAD~3
83cca8b HEAD@{1}  commit: feat: add tip calculator
2a09040 HEAD@{2}  commit: docs: update exercises
7b3d2d9 HEAD@{3}  commit: feat: update welcome message
```

> **DO** — simulate losing commits and recovering them.

```bash
git switch -c practice/reflog-rescue

# Make 3 commits you "care about"
echo "// important change 1" >> src/utils.js && git add . && git commit -m "feat: change 1"
echo "// important change 2" >> src/utils.js && git add . && git commit -m "feat: change 2"
echo "// important change 3" >> src/utils.js && git add . && git commit -m "feat: change 3"

git log --oneline    # see your 3 commits
```

Now simulate the disaster:
```bash
git reset --hard HEAD~3    # "oh no, I went too far!"
git log --oneline          # commits appear gone
```

Recover using reflog:
```bash
git reflog                 # find HEAD@{1} — the state before the reset
                           # look for "feat: change 3" entry
git reset --hard HEAD@{1}  # or use the SHA directly
git log --oneline          # commits are back!
```

---

## Challenge

> **DO** — complete all steps before moving to exercise 8.

- [ ] On `practice/reset-me` from 7.4, make a commit then use `git reset --soft HEAD~1` to uncommit it — fix the message and recommit cleanly
- [ ] Make a second commit, then use `git revert HEAD --no-edit` — observe that history now has both the original commit AND an undo commit (not erased)
- [ ] Compare: `git reset --hard HEAD~1` vs `git revert` — run both on throwaway commits and inspect the log each time to see the difference
- [ ] Run `git reflog` — find and count how many HEAD moves you've made in this exercise

---

## Key Concepts

> **READ** — review before moving on.

| Command | Scope | Safe on shared branch? |
|---------|-------|----------------------|
| `git restore` | Working tree / staging | Yes |
| `git commit --amend` | Last commit (rewrites it) | No |
| `git reset` | Commits (rewrites history) | No |
| `git revert` | Commits (adds new commit) | Yes |
| `git reflog` | Recovery tool | Yes (read-only) |
