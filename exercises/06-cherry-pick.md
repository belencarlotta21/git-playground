# Exercise 6 — Cherry-pick: apply specific commits

> **Scenario:** A teammate pushed a typo fix on `hotfix/menu-typo` but forgot to apply it to `main`. The fix is just one commit. You don't want the whole branch — just that one commit. Cherry-pick to the rescue.

## Goal
Copy individual commits from one branch to another.

```
hotfix/menu-typo:   A───B───[C]        C = the fix you want

main:               A───B───D───C'     C' = copy of C, new SHA, same change
```

---

## 6.1 When to use cherry-pick

> **READ** — identify the right use cases.

- You fixed a bug on a feature branch — need it on `main` now
- A commit was made to the wrong branch — move it over
- Backport a fix to an older release branch

---

## 6.2 Basic cherry-pick

> **READ** — understand the pattern before doing it in 5.3.

```bash
# Find the commit SHA you want
git log --oneline feature/bugfix-branch

# Apply it to current branch
git switch main
git cherry-pick <sha>
```

This creates a **new commit** on `main` with the same changes but a different SHA.

```
Before:
  main:              A───B───D
  hotfix/menu-typo:  A───B───C      ◄── C is the fix

After cherry-pick:
  main:              A───B───D───C'  ◄── C' = copy with new SHA
  hotfix/menu-typo:  A───B───C       ◄── unchanged
```

---

## 6.3 Practice with the pre-built branch

> **DO** — cherry-pick the typo fix from the remote hotfix branch.

```bash
# See what's on the hotfix branch
git log --oneline origin/hotfix/menu-typo

# Copy just the fix commit to main
git switch main
git cherry-pick <sha-of-the-fix-commit>
```

After cherry-picking, run `git show HEAD` to confirm the fix landed on main.

---

## 6.4 Cherry-pick a range

> **READ** — quick reference for picking multiple commits.

```bash
# Apply commits from sha1 (exclusive) to sha2 (inclusive)
git cherry-pick <sha1>..<sha2>

# Apply commits from sha1 (inclusive) to sha2 (inclusive)
git cherry-pick <sha1>^..<sha2>
```

```
Range example: pick C, D, E (not B):
  feature:  A───B───C───D───E

git cherry-pick B..E    → applies C, D, E
git cherry-pick B^..E   → applies B, C, D, E
```

---

## 6.5 Cherry-pick options

> **READ** — useful flags to know.

```bash
git cherry-pick <sha> --no-commit    # apply changes but don't commit yet
                                      # useful to combine multiple picks into one commit

git cherry-pick <sha> -x             # append "(cherry picked from commit <sha>)"
                                      # good for tracking backports

git cherry-pick <sha> -e             # edit commit message before committing
```

---

## 6.6 Conflict during cherry-pick

> **READ** — same pattern as merge conflicts.

```bash
git cherry-pick <sha>
# CONFLICT: edit the file, remove markers
git add <resolved-file>
git cherry-pick --continue

# Or bail out
git cherry-pick --abort
```

---

## 6.7 Undo a cherry-pick

> **READ** — know both options depending on whether you've pushed.

If you haven't pushed:
```bash
git reset --hard HEAD~1    # remove the cherry-picked commit
```

If already pushed:
```bash
git revert <sha>           # creates a new commit that undoes it
```

```
reset --hard: removes commit from history (local only — safe before push)
revert:       adds a new "undo" commit (safe for shared branches)
```

---

## Challenge

> **DO** — complete all steps to finish the lab.

- [ ] Undo the cherry-pick from 6.3: `git reset --hard HEAD~1`
- [ ] Cherry-pick the same commit again, this time with the `-x` flag — run `git show HEAD` and notice the `(cherry picked from commit ...)` line in the message
- [ ] Create your own branch `practice/two-fixes` with 2 commits (two small changes to `src/utils.js`)
- [ ] Switch to `main` and cherry-pick only the **second** commit — leave the first one behind
- [ ] Run `git log --oneline` — verify only one of your two commits landed on main

---

## Key Concepts

> **READ** — review before finishing.

- Cherry-pick copies a commit — it doesn't remove it from the source branch
- New SHA because the parent commit differs
- Use `-x` flag when backporting so the audit trail is clear
