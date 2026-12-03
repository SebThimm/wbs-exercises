
Let's talk about how you actually talk to Claude, since the quality of what you get back depends heavily on how you ask.

#### Be specific about what you want

A vague prompt makes Claude guess at scope, file locations, and intent. A specific prompt gets you a result closer to what you actually pictured on the first try.

**Vague:**

> "make the page load data"

**Specific:**

> "In `app.js`, write a function that fetches JSON from `https://api.example.com/users`, handles a failed response with a try/catch, and renders each user's name into a `<li>` inside the `#user-list` element."

The second version tells Claude the file, the API involved, the error handling you expect, and exactly where the output should land in the DOM. Less guessing, less back and forth.

#### Give it constraints, not just goals

Telling Claude what to avoid is just as useful as telling it what to build.

> "Add a click event listener to `.menu-toggle` that toggles a `.open` class on `nav`. Don't use any external libraries, plain JavaScript and CSS transitions only."

Without that last sentence, Claude might reach for a library you don't have installed. Constraints like "no dependencies," "use CSS Grid not Flexbox," or "vanilla JS only" keep the output matching your project's setup.

#### Ask for one thing at a time on tricky work

For anything with a few moving parts, breaking your ask into steps (or using **plan mode**, which you met in the permission modes lesson) gets more reliable results than one giant instruction.

**One big ask:**

> "Build a full contact form with validation, a fetch submission, and animated error messages"

**Broken into steps:**

> "First, build the HTML structure for a contact form with name, email, and message fields. Then, add CSS for layout and spacing. Then, add JS validation that checks the email field with a regex before allowing submit. Finally, wire up a fetch POST request to `/api/contact` and show a success or error message."

Claude can handle the big version too, but breaking it up gives you a chance to review and correct course after each piece, especially useful while you're still learning what "good" output looks like.

#### Show it real examples when you have a convention

If your project already has a pattern, point Claude at it instead of describing it from scratch.

> "Look at how `fetchPosts()` in `posts.js` handles errors, and write `fetchComments()` in `comments.js` the same way."

This is often faster and more accurate than explaining your error-handling style in words, Claude can just read the existing code.

#### Tell it what "done" looks like

For anything testable in the browser, describe how you'll verify it worked.

> "Add a CSS media query so the nav collapses into a hamburger menu below 768px. I should be able to resize the browser and see it switch."

That last sentence gives Claude (and you) a clear finish line.

#### Choosing a Model

Claude Code lets you switch which model is doing the work and matching the model to the task saves you time and usage.

Switch anytime with `/model`, or launch a session on a specific one with `claude --model <name>`.

|Model|Good for|
|---|---|
|**Sonnet**|Your everyday default. Great for writing HTML/CSS, DOM manipulation, event handling, and most day-to-day JS work in this course|
|**Opus**|Save for genuinely hard problems, tricky bugs, or when you're asking Claude to reason through a design decision with several trade-offs|
|**Haiku**|Small, mechanical edits, fixing a typo, renaming a variable, quick one-line fixes where speed matters more than depth|

**Try it:** run `/model` right now and look at the picker. Notice Sonnet is likely your starting default, that's intentional, it's the best balance of speed and quality for the kind of work you'll be doing in this course.

A good habit: start every session on the default model, and only reach for Opus when Sonnet is clearly struggling with something that needs deeper reasoning, like debugging a subtle DOM timing issue or reasoning about race conditions in a fetch chain.

You may also hear about **Fable**, Anthropic's most capable model family. It's very powerful, but it also uses up your usage allowance the fastest. It's overkill for most of this course, so stick to Sonnet by default and reach for Opus or Haiku only when the task calls for it.

#### Resources

- [Prompt engineering guide (official docs)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview)
- [Choosing a model and effort level in Claude Code](https://claude.com/blog/claude-model-and-effort-level-in-claude-code)
- [Model configuration reference](https://code.claude.com/docs/en/model-config)