
So far, Claude has read your files fresh every session, with no memory of your preferences from last time. `CLAUDE.md` fixes that. It's a plain [markdown](https://www.markdownguide.org/getting-started) file that Claude automatically reads at the start of every session in that project. Think of it as a short briefing note for a new teammate who has no context yet. (If you're unfamiliar with markdown, refer this [markdown guide](https://www.markdownguide.org/basic-syntax) for syntax)

Put things in it like:

- Build and test commands (`npm run dev`, `npm test`)
- Coding conventions ("use 2-space indentation," "components live in `src/components/`")
- Anything you find yourself repeating to Claude session after session

**Try it now:** in your project folder, run:

```
/init
```

Claude will look through your codebase and generate a starting `CLAUDE.md` with commands and conventions it discovered on its own. From there, you can open it any time with `/memory` and add your own notes but keep it concise. Short, specific instructions like `"run 'npm test' before committing"` work far better than vague ones like `"test your changes properly"`.

A couple of practical notes:

- A project `CLAUDE.md` lives at the root of your repo and gets shared with your team through version control (git), so put team-wide standards there, not personal secrets or local URLs.
- If you want private notes just for yourself in that project, create a `CLAUDE.local.md` instead and add it to `.gitignore`.

#### AGENTS.md

You may run into repos that already have an `AGENTS.md` file. This is a more general convention used by several AI coding tools (not just Claude Code) to store project instructions in one shared format.

Here's the important part: **Claude Code reads `CLAUDE.md`, not `AGENTS.md`, directly.** If a project already has an `AGENTS.md` and you don't want to duplicate the same instructions in two files, you can import it into `CLAUDE.md` as shown below:

```markdown
@AGENTS.md

#### Claude Code

Run `npm test` after changing files under `src/`.
```

This pulls in everything from `AGENTS.md`, and you can still add Claude-specific notes underneath.

Run `/context` afterward to confirm `CLAUDE.md` shows up under "Memory files". That's your check that Claude actually picked it up.