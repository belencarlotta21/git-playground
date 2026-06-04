# Git Cheat Sheet

## The Three Areas

```
                         git restore --staged
                     ◄───────────────────────
┌──────────────┐   git add    ┌──────────────┐  git commit  ┌──────────────┐   git push   ┌──────────────┐
│ Working Tree │ ───────────► │ Staging Area │ ───────────► │ Local Repo   │ ───────────► │    Remote    │
│ (files/disk) │              │   (index)    │              │  (history)   │ ◄─────────── │   (origin)   │
└──────────────┘              └──────────────┘              └──────────────┘   git pull   └──────────────┘
    ▲                                                               │
    └───────────────── git restore ◄────────────────────────────────┘
                                                                     
```

## Staging & Committing

| Command | What it does |
|---------|-------------|
| `git status` | Show file states |
| `git add <file>` | Stage a file |
| `git add .` | Stage all changes in current directory |
| `git add -p <file>` | Stage hunks interactively |
| `git commit -m "msg"` | Commit with message |
| `git commit --amend` | Rewrite last commit |
| `git diff` | Working tree vs staging |
| `git diff --staged` | Staging vs last commit |

## History & Search

| Command | What it does |
|---------|-------------|
| `git log --oneline` | Compact history |
| `git log --oneline --graph --all` | Visual branch history |
| `git log --author="name"` | Filter by author |
| `git log --grep="text"` | Filter by commit message |
| `git log -S "string"` | Find commits that added/removed a string |
| `git log --since="2 weeks ago"` | Filter by date |
| `git log -p` | Full diff per commit |
| `git log -p <file>` | Full diff per commit for one file |
| `git log -- <file>` | History for a specific file |
| `git blame <file>` | Show last commit per line |
| `git blame -L N,M <file>` | Blame only lines N through M |
| `git show <sha>` | Inspect a specific commit |
| `git grep "text"` | Search file contents across tracked files |
| `git grep -n "text"` | Same, with line numbers |
| `git grep "text" <branch>` | Search in a specific branch |

## Branching

| Command | What it does |
|---------|-------------|
| `git branch` | List local branches |
| `git switch -c <name>` | Create + switch branch |
| `git switch <name>` | Switch branch |
| `git branch -d <name>` | Delete (safe — only if merged) |
| `git branch -D <name>` | Delete (force) |

## Merging

| Command | What it does |
|---------|-------------|
| `git merge <branch>` | Merge branch into current |
| `git merge --no-ff <branch>` | Force a merge commit |
| `git merge --abort` | Cancel in-progress merge |

## Rebasing

| Command | What it does |
|---------|-------------|
| `git rebase <branch>` | Replay commits onto branch tip |
| `git rebase -i HEAD~N` | Interactive rebase (last N commits) |
| `git rebase --continue` | Continue after resolving conflict |
| `git rebase --abort` | Cancel rebase entirely |
| `git rebase --onto <new> <old> <branch>` | Move branch to new base |

## Cherry-pick

| Command | What it does |
|---------|-------------|
| `git cherry-pick <sha>` | Copy commit to current branch |
| `git cherry-pick <sha1>..<sha2>` | Copy range, sha1 exclusive |
| `git cherry-pick <sha1>^..<sha2>` | Copy range, sha1 inclusive |
| `git cherry-pick <sha> -x` | Copy + record source commit |
| `git cherry-pick <sha> -e` | Copy + edit message |
| `git cherry-pick --no-commit <sha>` | Apply changes without committing |
| `git cherry-pick --continue` | Continue after conflict |
| `git cherry-pick --abort` | Cancel |

## Remote

| Command | What it does |
|---------|-------------|
| `git remote -v` | Show remote URLs |
| `git fetch origin` | Download remote changes |
| `git push -u origin <branch>` | Upload branch + track |
| `git pull` | fetch + merge |
| `git branch -r` | List remote branches |

## Undoing

| Command | What it does |
|---------|-------------|
| `git restore <file>` | Discard working tree changes |
| `git restore --staged <file>` | Unstage a file |
| `git checkout <file>` | Discard working tree changes (classic) |
| `git checkout .` | Discard all working tree changes (classic) |
| `git reset HEAD~1` | Undo last commit, keep changes |
| `git reset --hard HEAD~1` | Undo last commit, discard changes |
| `git reset --hard origin/main` | Reset local branch to match remote |
| `git revert <sha>` | New commit that undoes sha |

## Stash

| Command | What it does |
|---------|-------------|
| `git stash push -m "msg"` | Save uncommitted changes with a label |
| `git stash list` | Show all stashed entries |
| `git stash pop` | Restore latest stash and remove it |
| `git stash apply` | Restore latest stash but keep it in stack |
| `git stash apply stash@{N}` | Restore a specific stash entry |
| `git stash show -p` | Show the diff of what's in the latest stash |
| `git stash push <file>` | Stash a specific file only |
| `git stash drop stash@{N}` | Delete a specific stash entry |
| `git stash clear` | Delete all stashes |
