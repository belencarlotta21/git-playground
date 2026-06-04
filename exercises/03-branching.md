# Exercise 3 — Branching: branch, switch, push

> **Scenario:** You're adding a greeting feature to the app. Your colleague is building something else at the same time. Create a branch so you don't step on each other, then push it so they can see your progress.

## Goal
Create, navigate, and manage branches.

```
A branch is just a pointer to a commit. Creating one is instant and free.

  A───B───C   ◄── main (HEAD)

After: git switch -c feature/greeting

  A───B───C   ◄── main
            \
             (HEAD now here) ◄── feature/greeting

After one commit on the branch:

  A───B───C         ◄── main
            \
             D      ◄── feature/greeting (HEAD)
```

---

## 3.1 List branches

> **READ** — run these to see what branches exist before you create any.

```bash
git branch            # local branches
git branch -r         # remote branches
git branch -a         # all (local + remote)
git branch -v         # with last commit info
```

---

## 3.2 Create and switch

> **READ** — two equivalent ways to create and switch branches.

```bash
# Modern (Git 2.23+)
git switch -c feature/my-feature      # create + switch

# Classic (always works)
git checkout -b feature/my-feature    # create + switch

# Create from a specific point
git switch -c hotfix/bug main         # branch off main
git checkout -b hotfix/bug main       # same, classic
```

---

## 3.3 Practice: build a feature branch

> **DO** — run each command and observe the history after.

```bash
# Start from main
git switch main

# Create your branch
git switch -c feature/greeting

# Edit src/app.js — uncomment or improve the greet() function
# Then commit:
git add src/app.js
git commit -m "feat: add greet function"

# Make a second commit on the branch
# Edit src/app.js again — improve greet() further
git add src/app.js
git commit -m "feat: improve greeting with name parameter"
```

Now view the diverging history:
```bash
git log --oneline --graph --all
```

Expected output:
```
* e4f1a2b (HEAD -> feature/greeting) feat: improve greeting with name parameter
* c3d0912 feat: add greet function
* 9701bf8 (main) feat: add initial source files
```

---

## 3.4 Push your branch

> **DO** — push `feature/greeting` to your fork.

```bash
git push origin feature/greeting
```

Until now, `feature/greeting` only existed on your machine. After this push, `origin/feature/greeting` (your fork) has it too:

```
Before push:                  After push:
  local:  feature/greeting      local:  feature/greeting
  remote: (nothing)             remote: origin/feature/greeting
```

Confirm it landed:
```bash
git branch -r
```

---

## 3.5 Switch back without losing work

> **READ** — know this before you need it.

If you have uncommitted changes and need to switch branches:

```bash
# Option A — stash them
git stash
git switch main
git switch -          # go back to previous branch
git stash pop

# Option B — commit (even a WIP commit)
git commit -m "wip: mid-feature"
git switch main
```

```
Stash is a stack:

git stash      → saves working tree changes onto stash stack
git stash pop  → restores top of stash, removes it from stack
git stash list → shows all stashed entries
```

---

## 3.6 Delete branches

> **READ** — know both options and when to use each.

```bash
git branch -d feature/greeting    # safe: only deletes if merged
git branch -D feature/greeting    # force delete (unmerged changes lost)
```

---

## 3.7 Rename a branch

> **READ** — quick reference.

```bash
git branch -m old-name new-name   # rename local branch
git branch -m new-name            # rename current branch
```

---

## Challenge

> **DO** — complete all steps before moving to exercise 3.

- [ ] Create branch `feature/goodbye` from `main`
- [ ] Add a `goodbye(name)` function to `src/app.js`, commit it
- [ ] Switch back to `main` — verify `goodbye()` is gone
- [ ] Switch back to `feature/goodbye` — verify it's there
- [ ] Run `git log --oneline --graph --all` and observe the divergence

---

## Key Concepts

> **READ** — review before moving on.

- Branches are just pointers to commits — cheap and fast
- `HEAD` points to your current branch (or commit in detached state)
- Working tree + staging area are shared across branch switches
- `git push origin <branch>` uploads a branch that doesn't exist on the remote yet
