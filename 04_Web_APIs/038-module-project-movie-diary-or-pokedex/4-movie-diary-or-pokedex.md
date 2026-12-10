# ![🛠️](https://s.w.org/images/core/emoji/17.0.2/svg/1f6e0.svg) Movie Diary (or Pokédex)

Hey there! Welcome to your collaborative project, where you'll dive deep into practicing the DOM, Web Storage, and Fetch APIs. You'll get to work with real-world data while learning how to partner effectively with Claude as your AI pair programmer. We're giving you two fun options to choose from: Movie Diary ([TMDB API](https://developer.themoviedb.org/docs/getting-started)) or Pokédex Diary ([PokéAPI](https://pokeapi.co/)). Both present the exact same engineering challenges, so pick your team's favorite and let's get started!

**The starter repo is built as the Movie Diary by default.** If your group chooses the Pokédex, you need to switch the repo over before you start any task. There are two ways to do it:

- **Tell Claude.** Say that your group is building the Pokédex. Claude will explain what the switch does and ask you to confirm, then make the changes for you: renaming `journal.html`/`journal.js` to `pokedex.html`/`pokedex.js`, rewording the comments and titles from movies to Pokémon, and removing the TMDB token setup since PokéAPI doesn't need a token.
- **Run it yourself.** In the repo root, run `node .claude/hooks/variant.mjs pokedex`. This is a helper script that ships with the starter repo. You'll learn what hooks are, and why it lives in a `hooks` folder, later in the course. Run like this, it only describes what it would change. To apply the changes, run it again with `--yes`: `node .claude/hooks/variant.mjs pokedex --yes`.

![❗️](https://s.w.org/images/core/emoji/17.0.2/svg/2757.svg) The switch cannot be undone. Going back to the Movie Diary means starting again from a fresh copy of the template, so do it once, as a group, before anyone writes code.

#### ![🎯](https://s.w.org/images/core/emoji/17.0.2/svg/1f3af.svg) Focus: Core Web APIs (DOM, Web Storage, Fetch API) and MVP

#### ![⌛](https://s.w.org/images/core/emoji/17.0.2/svg/231b.svg) Duration: 2 Days (Full Time) / 10 Days (Part Time)

#### ![📈](https://s.w.org/images/core/emoji/17.0.2/svg/1f4c8.svg) Presentation: Mandatory (TBD by Instructor)

#### ![👥](https://s.w.org/images/core/emoji/17.0.2/svg/1f465.svg) Format: Group Project

#### ![📦](https://s.w.org/images/core/emoji/17.0.2/svg/1f4e6.svg) Repository: [Starter Code Repository](https://github.com/WebDev-WBSCodingSchool/starter-movie-diary/tree/main) (Refer [Starter Repo Guide](https://learn.wbscodingschool.com/courses/primer-ai-software-development/lessons/project/topic/%f0%9f%93%96-starter-repo-guide/))

#### ![📝](https://s.w.org/images/core/emoji/17.0.2/svg/1f4dd.svg) Project requirements

|ID|Functional Requirement|Description|
|---|---|---|
|FR001|Group Collaboration|You build it as a group, and everyone shares responsibility for it.|
|FR002|Group Guidelines|Follow best practices for teamwork and communication.|
|FR003|Public GitHub Repo|Work in one public repo created from the template. Do not add instructors as collaborators.|
|FR004|PR Workflow|All updates merge into `main` strictly through Pull Requests.|
|FR005|Core Web APIs|Demonstrate usage of `DOM manipulation`, `localStorage`, and `fetch`.|
|FR006|Tailwind Styling|Style UI using Tailwind CSS utilities via CDN script.|
|FR007|File Structure|Setup dual-page app (`index.html` ↔ `main.js`, `journal.html` ↔ `journal.js`).|
|FR008|Navigation Bar|A navbar on **both** pages, switching between the homepage and the journal.|
|**FR009**|**Fetch API Data**|**Fetch and render popular movies or Pokémon dynamically on load.**|
|**FR010**|**Search Modal**|**Provide search input; display query results or messages in a dialog modal.**|
|**FR011**|**Component Cards**|**Each movie's image, title and info, laid out as a card.**|
|**FR012**|**Save to Favourites**|**An "add to favourites" button that stores the movie as an object in an array in `localStorage`.**|
|**FR013**|**Empty & Error States**|**When the films cannot be loaded, or a search finds nothing, the page says so instead of sitting empty.**|
|**FR014**|**Card State Toggle**|**A card's favourite button shows whether that film is already in your journal, and flips when you click it.**|
|**FR015**|**Favourites Display**|**The journal page lists the favourite movies from `localStorage`, with image, title and info.**|
|**FR016**|**Personal Notes**|**Allow users to attach custom text notes to saved objects in `localStorage`.**|
|**FR017**|**Remove Favourites**|**Delete selected objects from `localStorage` and update the view without full reload.**|

![❗️](https://s.w.org/images/core/emoji/17.0.2/svg/2757.svg) _Note: Requirements marked in **bold** are student-authored and must be written manually first._

### Working with Claude

**What you must write yourself initially:**

- **Core Web APIs logic**: Writing `fetch` calls to TMDB or PokéAPI, DOM rendering for cards and search modals, and reading, saving, or removing items in `localStorage`.

**What Claude can help you with immediately:**

- Generating all HTML markup and applying Tailwind CSS utility classes.
- Building the navigation bar and initial page content.
- Writing JSDoc annotations and code documentation.
- Explaining error messages, guiding Git commands, and reviewing teammate Pull Requests.

### The Setup & Constraints

- **Vanilla JavaScript Only**: Use plain `<script>` tags and Tailwind CSS via CDN. Do not use build steps, `npm install`, Vite, or ES modules.
- **API Credentials (Movie Diary only)**: Store your TMDB token in `config.js` (created by copying `config.example.js`). This file is gitignored so your key is never committed to GitHub. If a token gets committed accidentally, generate a new one immediately.
- **Git Identity**: Ensure the email from `git config user.email` matches the address listed in `PLAN.md` exactly, as your progress is tracked under this email. Use the same machine email setup everywhere.

### ![🤓](https://s.w.org/images/core/emoji/17.0.2/svg/1f913.svg) Tips for Effective Planning & Collaboration

- **Coordinate around `main.js`**: Six of the core tasks touch `main.js`. Keep feature branches small, communicate before editing shared files, and merge via Pull Requests frequently to prevent massive merge conflicts.
- **Maximize PR reviews**: Reviewing a teammate’s Pull Request and answering Claude's verification questions unlocks AI assistance for that feature type across your own workspace.
- **Daily stand-ups & ASK FOR HELP:** You can use Slack Huddles to stay connected. If you're stuck on a problem for more than 30 minutes, don't hesitate to reach out for assistance—whether from Claude, your teammates, or your instructor during daily stand-ups.

**Project Resources**

- [TMDB API Documentation](https://developer.themoviedb.org/docs/getting-started)
- [PokéAPI Documentation](https://pokeapi.co/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs/installation)