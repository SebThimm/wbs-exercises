
We've already covered the built-in commands, things like `/help`, `/clear`, and `/init`. Now let's build one of your own.

#### What is a custom command?

A custom slash command is a saved prompt you can trigger by typing `/` followed by a name. Instead of retyping the same detailed instructions every time you want Claude to do a repetitive task, you write the instructions once into a file, and from then on it's just `/your-command-name`.

Under the hood, a custom command is nothing more than a markdown file. When you type the command, Claude reads that file's contents and treats it as your prompt.

#### Where they live

Custom commands are stored as `.md` files inside a `.claude/commands/` folder, and there are two possible locations depending on how widely you want the command available:

- **Project commands:** `.claude/commands/` inside your project folder. These get shared with your team through version control, so they're great for team-wide workflows.
- **Personal commands:** `~/.claude/commands/` in your home directory. These follow you across every project on your machine, useful for habits that are personal to you rather than the team.

The filename becomes the command name. A file called `review.md` becomes `/review`.

#### Building one

1. Create the commands folder if it doesn't exist yet: `mkdir -p .claude/commands`
2. Create a markdown file inside it, named after what you want to type, for example `review.md`
3. Write your prompt inside it, optionally with a small frontmatter block at the top. Frontmatter is a block of metadata placed at the very top of the Markdown file typically enclosed between triple dashes (---). It defines configuration options or extra context before the main content begins. You'll see an example below.

The frontmatter is optional, but two fields are worth knowing:

- `description`: a short summary shown in `/help` and the autocomplete menu
- `argument-hint`: shows what arguments the command expects, so you remember how to use it later

#### Passing in arguments

If you want the command to accept input each time you run it, use `$ARGUMENTS` inside your prompt. Whatever you type after the command name gets substituted in.

```
/fix-issue 214
```

with `$ARGUMENTS` in the file becomes "issue 214" wherever `$ARGUMENTS` appears.

#### A good use case

Custom commands shine for anything you catch yourself typing over and over, code review checklists, commit message formatting, bug triage, or auditing code against your team's standards. If you're explaining the same multi-step process to Claude more than twice, it's a good candidate for a command.

#### Example

Here's a command that reviews a file against a team's color-styling standard, saved as `.claude/commands/review-colors.md`:

```markdown
---
description: Check if a file uses our standard color palette
argument-hint: [filename]
---

Review the file $ARGUMENTS and check it against our standard colors:

- Primary: #FF6B6B
- Secondary: #4ECDC4
- Accent: #95E1D3

Report:

1. Whether the colors match our standards
2. Any deviations found
3. Suggested fixes with exact code
```

**Try it:** save that file, then in your project run:

```
/review-colors styles.css
```

Claude reads the file, substitutes `styles.css` in for `$ARGUMENTS`, and runs the review exactly the way you wrote it, every time, with no retyping.

One thing to know for later: Claude Code has a more powerful version of this same idea called **skills**, which you saw mentioned in the getting-started lesson and which we'll talk about in detail later. Files in `.claude/commands/` still work exactly as described here, so what you build today won't break, it's simply the simpler starting point before skills.