# Exercise 8 — Bisect: find the commit that broke everything

> **Scenario:** A user reported wrong prices — `$13` instead of `$12.99`. The `formatPrice()` function is broken. It worked fine a week ago. There are 8 commits since then. You don't want to read all 8 — you want git to binary-search through them and pinpoint the exact commit that introduced the bug.

## Goal
Use `git bisect` to efficiently find which commit introduced a regression.

---

## 8.1 How bisect works

> **READ** — understand the binary search before running any commands.

Bisect cuts the commit range in half at each step. You mark each midpoint as `good` or `bad`, and git narrows down until it finds the exact first bad commit.

```
8 commits to search → takes at most 3 steps (log₂ of 8)

Commits: 1───2───3───4───5───6───7───8
                      ▲ BUG introduced here

Step 1: test commit 4 → bad  → search 1-3
Step 2: test commit 2 → good → search 3-3
Step 3: test commit 3 → good → bisect concludes: commit 4 is the first bad commit
```

Compare to manual search: 8 commits checked worst-case vs 3 with bisect.

---

## 8.2 Basic bisect workflow

> **READ** — learn the commands before using them in 7.3.

```bash
git bisect start              # begin bisect session
git bisect bad                # mark current commit as bad (has the bug)
git bisect good <sha>         # mark a known-good commit (before the bug)

# Git checks out the midpoint — test it, then mark:
git bisect good               # this commit is fine
git bisect bad                # this commit has the bug

# When bisect finds the culprit, it prints:
# "<sha> is the first bad commit"

git bisect reset              # exit bisect, return to original branch
```

During bisect, HEAD is detached at each midpoint. Just test and mark — git handles navigation.

---

## 8.3 Find the bug in the practice branch

> **DO** — run the bisect session on the pre-built buggy branch.

The bug: `formatPrice(12.99)` should return `$12.99` but returns `$13`.

```bash
git fetch origin
git switch practice/find-the-bug
```

Start a bisect session:

```bash
git bisect start
git bisect bad                          # current HEAD (commit 8) is broken
git bisect good origin/main            # main has the working version
```

At each step git checks out a commit. Test it:
```bash
grep "toFixed" src/utils.js            # good = toFixed(2), bad = toFixed(0)
```

Mark it and repeat until git announces the culprit:
```bash
git bisect good    # or
git bisect bad
```

When done:
```bash
git bisect reset   # back to practice/find-the-bug
```

---

## 8.4 Automated bisect with a test script

> **READ** — skip the manual marking entirely by giving bisect a script to run.

```bash
git bisect start
git bisect bad
git bisect good origin/main

# Run a script at each step — exits 0 = good, non-zero = bad
git bisect run sh -c 'grep -q "toFixed(2)" src/utils.js'
```

Git runs the script at each midpoint automatically and finds the first bad commit without any manual input.

```
Bisect run result:
  <sha> is the first bad commit

  commit <sha>
  Author: ...
  Date:   ...

      fix: update formatPrice for whole numbers
```

---

## 8.5 Read the bad commit

> **DO** — inspect the commit bisect found.

```bash
git show <sha-of-bad-commit>    # see exactly what changed
```

You'll see the one-line diff that introduced the bug:
```diff
-  return `$${amount.toFixed(2)}`;
+  return `$${amount.toFixed(0)}`;
```

Now you know exactly what to fix and who made the change.

---

## Challenge

> **DO** — complete all steps.

- [ ] Fix the bug: switch to a new branch `fix/price-format`, correct `toFixed(0)` back to `toFixed(2)` in `src/utils.js`, and commit it with a descriptive message
- [ ] Run `grep "toFixed" src/utils.js` to confirm the fix

---

## Key Concepts

> **READ** — review before finishing.

- Bisect does binary search — finds bugs in O(log n) steps instead of O(n)
- `git bisect run <script>` fully automates it — script exits 0 for good, non-zero for bad
- Always run `git bisect reset` when done — restores HEAD to your branch
- Works best when you have a reliable, fast test for "is the bug present?"
