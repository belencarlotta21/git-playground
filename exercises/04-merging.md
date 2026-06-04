# Exercise 4 — Merging: merge + conflict resolution

> **Scenario:** Your tech lead left two branches ready to merge. One is clean, one has a conflict. This is your first week dealing with real team git.

## Goal
Merge branches and resolve conflicts confidently.

---

## 4.1 Fast-forward merge

> **READ** — understand when this happens and what the history looks like.

Happens when the target branch has no new commits since the branch diverged.

```
Before:
  A───B───C             ◄── main (HEAD)
           \
            D───E       ◄── feature/tip-calculator

After: git switch main && git merge feature/tip-calculator
  A───B───C───D───E     ◄── main (HEAD), feature/tip-calculator

No merge commit — history stays linear. main pointer just moves forward.
```

```bash
git switch main
git merge feature/tip-calculator      # fast-forward: main pointer moves up
```

To always create a merge commit (preserves branch history):
```bash
git merge --no-ff feature/tip-calculator
```

```
With --no-ff:
  A───B───C─────────M   ◄── main (HEAD)  M = merge commit
           \       /
            D─────E     ◄── feature/tip-calculator
```

---

## 4.2 True merge (3-way)

> **READ** — understand when this happens.

When both branches have diverged, git creates a merge commit with two parents.

```
Before:
  A───B───C───F         ◄── main (HEAD)
       \
        D───E           ◄── feature/user-profiles

After: git switch main && git merge feature/user-profiles
  A───B───C───F───M     ◄── main (HEAD)  M = merge commit (two parents: F and E)
       \         /
        D───────E       ◄── feature/user-profiles
```

```bash
git switch main
git merge feature/user-profiles       # creates merge commit
```

Inspect the merge commit:
```bash
git log --oneline --graph --all
git show HEAD                         # shows both parents
```

---

## 4.3 Merge the practice branch

> **DO** — merge the pre-built tip-calculator branch into main.

```bash
git fetch origin
git switch main
git merge origin/feature/tip-calculator
```

Run `git log --oneline --graph --all` — observe the history shape.

---

## 4.4 Conflict resolution

> **DO** — trigger and resolve a real conflict.

Conflicts happen when two branches edited the same lines. Your tech lead's `feature/homepage` branch changed `welcome()` — but so did main. Time to resolve it.

```bash
git fetch origin
git switch main
git merge origin/feature/homepage     # this WILL conflict
```

Git marks conflicts in the file:

```
<<<<<<< HEAD                                    ← your branch (main)
  return `Welcome back, ${name}!`;
=======                                         ← divider between versions
  return `Hey ${name}, good to see you!`;
>>>>>>> origin/feature/homepage                 ← incoming branch
```

**Steps to resolve:**
1. Open `src/app.js` — find the conflict markers
2. Edit to keep what you want — delete all `<<<<<<<`, `=======`, `>>>>>>>` lines
3. Stage the resolved file:
   ```bash
   git add src/app.js
   ```
4. Complete the merge:
   ```bash
   git commit           # git pre-fills the merge commit message
   ```

To abort and go back to pre-merge state:
```bash
git merge --abort
```

---

## 4.5 Useful tools during conflicts

> **READ** — reference during conflict resolution.

```bash
git status                   # shows which files conflict
git diff                     # shows conflict markers in files
git log --merge              # commits that caused the conflict
git checkout --ours <file>   # take our version entirely
git checkout --theirs <file> # take their version entirely
```

Use a visual merge tool:
```bash
git mergetool              # opens configured tool (vimdiff, VSCode, etc.)
```

Configure VSCode as merge tool:
```bash
git config --global merge.tool vscode
git config --global mergetool.vscode.cmd 'code --wait $MERGED'
```

---

## Challenge

> **DO** — complete all steps before moving to exercise 4.

- [ ] Switch to `main`
- [ ] Create branch `feature/specials` — edit `welcome()` in `src/app.js` one way and commit (e.g. add today's special)
- [ ] Switch back to `main` — edit `welcome()` a different way and commit
- [ ] Merge `feature/specials` into `main` — resolve the conflict
- [ ] Verify with `git log --oneline --graph`

---

## Key Concepts

> **READ** — review before moving on.

| Merge type | When | Result |
|-----------|------|--------|
| Fast-forward | No divergence | Linear history |
| 3-way merge | Both diverged, no conflict | Merge commit |
| Conflict | Both changed same lines | Manual resolution needed |
