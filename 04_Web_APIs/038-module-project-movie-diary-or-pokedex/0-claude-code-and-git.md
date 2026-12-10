# ![📖](https://s.w.org/images/core/emoji/17.0.2/svg/1f4d6.svg) Claude Code and Git

Claude Code works with git the same way it works with your code, through natural conversation. You don't need special commands, just ask, and it runs the right git operations for you. Here's what that looks like in practice, and where you should stay in the driver's seat.

### What Claude can do

**Stage and commit changes**

Ask Claude to commit your work and it writes a descriptive commit message based on what actually changed, then runs `git add` and `git commit` for you. It looks at your diff, not just your prompt, so the message tends to reflect the real change.

**Create and name branches**

Claude can create a new branch following your team's naming convention, if you've documented that convention in `CLAUDE.md`, it follows it automatically without you having to repeat it each time.

**Open and manage pull requests**

For GitHub repos, Claude uses the `gh` CLI to open pull requests, write a title and description covering what changed and why, and update that description after you push more commits. It can also pull in review comments on an open PR and summarize what feedback you still need to address.

**Investigate history**

Claude can read `git log`, `git blame`, and diffs to answer questions like "who touched this function last" or "what changed between these two commits," which is genuinely useful when you're trying to understand unfamiliar code.

### What to watch out for

**Every git command still goes through your permission mode.** In Manual mode, Claude asks before running `git commit`, `git push`, or anything else. Actually read what it's about to run, don't just approve on reflex, this is exactly the safety net permission modes are for.

**Be extra careful with anything destructive.** Commands like `git push --force`, `git reset --hard`, or rewriting history can lose work permanently, yours or a teammate's. Don't approve these without understanding exactly what they'll do, and avoid letting Claude run them in Auto mode on a shared branch.

**Claude doesn't know your team's branch protection rules or review policy.** It will happily commit straight to `main` if you let it. Keep your repo's branch protections turned on so that mistakes get caught by GitHub, not just by you remembering to check.

**Commits and PRs get Claude attribution by default.** Claude Code adds a line like `Co-Authored-By: Claude` and a "Generated with Claude Code" note to commits and PR descriptions it creates. This is meant to be transparent about AI-assisted work, but if your team has a policy against it, you can turn it off in your settings file.

**Review before you trust.** Treat an AI-written commit message or PR description the same way you'd treat a teammate's, read it, make sure it actually describes what changed, and edit it if it doesn't.

### Resources

- [Git worktrees in Claude Code (official docs)](https://code.claude.com/docs/en/worktrees)
- [Permission modes (official docs)](https://code.claude.com/docs/en/permission-modes)
- [GitHub CLI (`gh`), used for PR creation](https://cli.github.com)
- [Claude Code settings reference (for attribution and other options)](https://code.claude.com/docs/en/settings-reference)