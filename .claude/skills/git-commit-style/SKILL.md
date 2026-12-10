---
name: git-commit-style
description: Commit message style for this repo (classic git convention). Use before creating a git commit or writing a commit message.
---

# Git Commit Style

Commit messages in this repo follow the classic git convention.

## Rules

### Subject line
- **English only**
- **Capitalized** first word
- **Imperative mood**: start with a verb (`Add`, `Update`, `Fix`, `Remove`, `Move`, `Rename`, `Refactor`)
  - Test: "If applied, this commit will *<subject>*" must read as a sentence
- **Max 50 characters**
- **No period** at the end
- **No prefixes**: no `feat:`, `chore:`
- **No emojis**
- Describe **what** changes, not how

### Body (optional)
- Separated from the subject by **one blank line**
- English only, wrap lines at **72 characters**
- Explain **why** the change was made and any non-obvious context
- Add a body when the reason is not obvious from the subject; skip it for trivial changes
- Bullet points (`-`) are fine for multiple related points

### Scope
- **One logical change per commit**: if the subject needs "and", split the commit

## Good examples

Subject only (trivial changes):
```
Add resume PDF
Fix broken link on about page
Remove unused header images
Rename blog post slug to match title
```

With body:
```
Update Flex theme to v2.5

The previous version overlapped the sidebar and content on mobile.
v2.5 fixes the responsive layout and adds dark mode support.
```

```
Move static assets into content/extra

Pelican copies files from content/extra to the output root, so the
resume PDF and favicon are now served from the expected URLs.
```

```
Disable Disqus comments on all pages

- Comments were mostly spam and never moderated
- Removes a third-party script and speeds up page load
```

## Bad examples

```
fix                                   -> what was fixed?
changes                               -> says nothing
WIP                                   -> do not commit to master
Fixed the bug.                        -> past tense, period, vague
add pdf and update theme and fix css  -> three commits in one
feat: add resume pdf                  -> no conventional-commit prefixes
```

## Workflow

1. Read `git diff --staged` and summarize the change in one sentence.
2. Stage only files that belong to this change; never stage secrets.
3. Write the message following the rules above.
4. Do not append a `Co-Authored-By` line.
