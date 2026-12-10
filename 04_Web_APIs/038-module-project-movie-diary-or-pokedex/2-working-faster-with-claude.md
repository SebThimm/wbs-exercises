# ![📖](https://s.w.org/images/core/emoji/17.0.2/svg/1f4d6.svg) Working faster with Claude

This lesson is about something different: not losing work, not losing your train of thought, and not wasting time re-explaining yourself.

### Checkpoints and Rewind

Claude Code automatically snapshots your code before every prompt you send. You don't turn this on, it just happens in the background as you work. If Claude takes a wrong turn, breaks something, or goes down a path you don't like, you can rewind to any earlier point in seconds.

#### How to use it

Press `Esc` twice on an empty prompt (or run `/rewind`) to open the rewind menu. You'll see a list of every prompt you sent this session. Pick the point you want to act on, then choose what to restore:

- **Code only**: undo the file changes, keep the conversation
- **Conversation only**: rewind what Claude remembers, keep the current files
- **Both**: reset everything back to that point

**Try it:** ask Claude to make a small change, then press `Esc` twice and look at the menu. You don't have to select anything, just get familiar with what's there so it's not unfamiliar the first time you actually need it.

#### What to know

- **Every prompt creates a checkpoint automatically.** There's nothing to set up.
- **Checkpoints persist across sessions**, so even a conversation you resume later still has its rewind history available.
- **Checkpoints don't track everything.** Changes made through Claude's file-editing tools are tracked, but changes made via a bash command (`rm file.txt`, `mv old.txt new.txt`) are not. If Claude deletes a file through the terminal instead of its Edit tool, rewind can't bring it back.
- **This is not a replacement for git.** Checkpoints are for quick, in-session recovery. Keep committing your work properly, checkpoints and version control solve different problems.

### Context Management

Every conversation has a limited amount of "memory," the context window. As a session runs longer, it fills up. Managing that space well is what keeps Claude sharp instead of slow and unfocused later in a long session.

#### The tools

- **`/context`**: shows you what's currently loaded into the conversation, how much of your context window is used, and by what (your `CLAUDE.md`, tool results, conversation history). Good for a sanity check when a session feels sluggish.
- **`/compact`**: summarizes the conversation so far into a shorter form, freeing up space while keeping the important parts. Claude Code does this automatically as you approach the limit, but you can trigger it yourself earlier if you know you're about to start something big.
- **`/clear`**: wipes the conversation entirely and starts fresh in the same terminal. Use this when you're switching to a completely unrelated task, no point carrying old context you don't need anymore.

#### What to know

- **A full context window doesn't just run out, it degrades quality first.** If Claude starts losing track of earlier details or repeating itself, check `/context`, you may be close to the limit.
- **Compacting loses detail, it doesn't remember everything perfectly.** Treat it as a summary, not a full transcript. If something specific and important came up early in a long session, don't assume it'll still be sharp in Claude's memory after a compact.
- **`/clear` is not the same as ending your session.** Your conversation is still saved beforehand (more on that next), `/clear` just starts a new, empty one in the same window.

### Session Management

A session is your saved conversation, tied to whichever project folder you were working in. Claude Code writes it to disk continuously as you work, so you can close your terminal, come back tomorrow, and pick up exactly where you left off.

#### Where they're saved

Sessions live at:

```
~/.claude/projects/<your-project-path>/<session-id>.jsonl
```

Your project's folder path gets turned into a safe filename (special characters replaced with `-`), and each conversation is its own `.jsonl` file inside it. On Windows, this same folder exists under your user profile (`C:\Users\you\.claude\projects\`).

You'll probably never need to open these files directly, but it's worth knowing they exist, and that everything is stored locally on your own machine, not somewhere you have to log into separately.

#### How to use them

- **`claude -c`**: continue your most recent conversation in this project
- **`/resume`** (inside a session) or **`claude -r`** (from your terminal): opens an interactive picker showing all your past sessions in this project, so you can jump into any of them, not just the last one
- **`claude -r <session-id>`**: resume a specific session directly by its ID, skipping the picker

**Try it:** finish a small task with Claude, close your terminal completely, then reopen it in the same project folder and run `claude -c`. You'll land right back where you left off, full history intact.

#### What to know

- **Sessions are scoped to the project folder you launched Claude Code from.** If you `cd` into a different folder, you'll see a different list of sessions.
- **They're not cleaned up immediately.** By default, old sessions (and their checkpoints) are kept for 30 days before automatic cleanup, so you have a decent window to come back to something.
- **Ending your terminal doesn't lose anything.** Since sessions save continuously, you never need to worry about closing your laptop mid-task, just resume later with `claude -c`.

### Resources

- [Checkpointing (official docs)](https://code.claude.com/docs/en/checkpointing)
- [Manage sessions (official docs)](https://code.claude.com/docs/en/sessions)
- [Model configuration, covering context windows and auto-compaction](https://code.claude.com/docs/en/model-config)