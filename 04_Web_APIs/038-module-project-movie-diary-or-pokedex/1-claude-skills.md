# ![📖](https://s.w.org/images/core/emoji/17.0.2/svg/1f4d6.svg) Claude Skills

You already know what commands are. Claude Skills take that same idea further, they're reusable packages of instructions that Claude can use either when you ask for them by name, or automatically, on its own, when it decides they're relevant to what you're doing.

### What is a skill?

A skill is a folder, not a single file. Inside it, a `SKILL.md` file holds two things:

- **Frontmatter** (a small metadata block at the top): tells Claude what the skill does and when to use it
- **Instructions** (everything below): the actual steps Claude follows once the skill is triggered

The important part is the `description` field in the frontmatter. Claude reads every skill's description at the start of a session, without loading the full instructions yet, and uses that to decide which skill fits your request. Only once a skill is actually needed does Claude load the rest of it. This means you can have dozens of skills sitting in a project without them clogging up every conversation.

For example, a skill could look like this:

```markdown
---
name: convert-to-tailwind
description: Refactors standard CSS or unstyled HTML into utility-first Tailwind CSS. Use when the user asks to convert CSS to Tailwind, rewrite styles using Tailwind utility classes, or make an HTML layout responsive with Tailwind.
---

1. Replace CSS rules and inline styles with equivalent Tailwind CSS utility classes.
2. Group utilities logically (layout, flexbox/grid, spacing, typography, colors, state variants).
3. Implement responsive design using standard Tailwind breakpoints (`sm:`, `md:`, `lg:`).
```

Now, let's imagine you enter the following prompt:

> "Here's a standard HTML navigation bar with custom CSS classes. Can you help me refactor this to use Tailwind CSS instead?"

**How Claude Loads It:**

At session start, Claude only reads the `description` field from frontmatter without loading the full instructions into memory. When you send the prompt above, Claude scans its indexed descriptions and recognizes that keywords like "refactor this to use Tailwind" match `convert-to-tailwind`. Once triggered, Claude automatically fetches the entire `SKILL.md` file into context and follows the specific 3-step workflow. You can ofcourse manually load the skill by typing the slash command (`/convert-to-tailwind`). When you type the slash command directly, Claude immediately bypasses automatic description matching and forces the entire SKILL.md file into the active session context.

Skills can also bundle extra files alongside `SKILL.md`, reference documents, scripts, templates, whatever the task needs. Those only get read when the skill actually needs them, so a skill can be as detailed as it needs to be without any of that cost until it's used.

This is exactly what we mentioned earlier when we talked about the `.claude/skills/` folder in your projects, the two skills already built into your course projects work exactly this way.

### When to use a skill

Reach for a skill instead of a simple command when:

- You want Claude to **discover and apply it automatically**, without you needing to remember to type a specific slash command
- The task involves **more than a single prompt**, like a checklist, a multi-step process, or reference material Claude should consult
- You're packaging something **reusable across many different requests**, not just one fixed action
- You want to **bundle supporting files** (templates, examples, scripts) alongside the instructions

If you just want a quick reusable prompt with no extra files and you're always going to type it yourself, a plain command is often enough. Skills earn their extra setup when the task has some real content to it.

### Building one

In one of your previous projects, create the skill's folder and its `SKILL.md` file:

```bash
mkdir -p .claude/skills/explain-code
```

_Note: The -p (parents) flag creates any missing parent folders automatically in one step, and prevents an error if the directory already exists_

Create a SKILL.md file in the above directory and paste the following.

```markdown
---
name: explain-code
description: Explains code using analogies and diagrams. Use when the user asks how something works or wants a codebase explained.
---

When explaining code, always include:

1. Start with a real-world analogy for what the code does
2. Draw a simple diagram (ASCII art is fine) showing the flow
3. Walk through the code step by step
4. Point out one common mistake or misconception related to this pattern
```

### Try it

Save that file, then either ask a natural question like "how does this function work?" and watch Claude pick the skill up on its own, or invoke it directly with `/explain-code`.

### Commands vs Skills: what's the difference?

At this point commands and skills might feel like the same thing wearing two different outfits, and honestly, they're closely related. Here's the clean way to think about it.

|                      | Command                                                       | Skill                                                                                  |
| -------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| **Stored as**        | A single `.md` file                                           | A folder containing `SKILL.md` (plus optional extra files)                             |
| **Location**         | `.claude/commands/name.md`                                    | `.claude/skills/name/SKILL.md`                                                         |
| **Invoked by**       | You, by typing `/name`                                        | You (`/name`), or automatically by Claude when it judges the task relevant             |
| **Supporting files** | Not supported, one prompt, one file                           | Can bundle reference docs, scripts, templates                                          |
| **Best for**         | A short, fixed, one-off prompt you'll always trigger yourself | A reusable, possibly multi-step capability you want Claude to reach for on its own too |


A useful way to remember it: **every command is basically a small skill with NO auto-loading and extra files.** . Also note, if you ever have both with the same name, the skill version wins.

**Practical rule of thumb for this course:** if it's a quick one-liner you'll always trigger yourself, a command is fine. If it's a real workflow you want Claude to recognize and apply even when you don't explicitly ask for it, or you need to attach reference material, build it as a skill.

### Resources

- [Skills in Claude Code (official docs)](https://code.claude.com/docs/en/skills)
- [Slash commands in Claude Code (official docs)](https://code.claude.com/docs/en/slash-commands)
- [Skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)
- [Anthropic's open-source skills repo (templates and example skills)](https://github.com/anthropics/skills)