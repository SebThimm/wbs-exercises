# 📖 Vite

Hello there! As we mentioned, in preparation for diving into React, we want to cover some things that will become immediately useful the moment we create our first React application.

With this tutorial we want to show you how a basic yet powerful development environment looks like, what a project is and anything from the directory structure to command line interactions!

### What is Vite?

Vite (pronounced "veet") is a modern and very fast frontend build tool that significantly improves the developer experience. Unlike older bundlers that have to process your entire application before the development server can start, Vite leverages native browser ES modules to serve your code almost instantly. It comes with a built-in development server that provides incredibly fast Hot Module Replacement (HMR). This means you can see your changes instantly in the browser without losing your page state or waiting for a full reload. Whether you're building a simple Vanilla JavaScript site or preparing for a complex React application, Vite streamlines the development process, making it easier and much faster to get your project up and running.

### Why choose Vite?

| What you do                | Traditional Bundlers                                                                      | How Vite levels it up                                                                                                                                                                                                                                         |
| -------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Hit save in VS Code**    | The tool has to rebuild parts of the bundle before reloading the page.                    | Vite streams only the changed module through native ES modules, so the refresh feels instant—even in large apps.                                                                                                                                              |
| **Start the dev server**   | Takes a moment (or sometimes minutes!) to scan and bundle the entire app before starting. | Vite just serves your source files as-is (ES modules again), so it launches in a blink                                                                                                                                                                        |
| **Run a production build** | Produces a standard, heavy bundle.                                                        | Vite hands the job to Rollup (or Rolldown in Vite 8), unlocking deep optimizations ([tree-shaking](https://developer.mozilla.org/en-US/docs/Glossary/Tree_shaking), fine-grained code-splitting, and a huge plugin ecosystem) you can tune as your app grows. |

### Under the hood

- **Native ESM dev server** – Vite doesn’t bundle in dev mode. They instead do something they call [Dependency Pre-Bundling](https://vite.dev/guide/dep-pre-bundling#dependency-pre-bundling), converting CommonJS or UMD modules into ESM, and converting ESM deps with many modules into a single file. You don’t need to worry about this, but Vite is fast. Very fast.
- **High-Performance Builds** – When you do need a bundle (for production), Vite leverages mature, lightning-fast ecosystems using Rollup (Vite 7) or Rolldown (Vite 8) so you can go from “zero config” today to “highly customized” tomorrow.
- **Rich framework plugins** – First-class templates and plugins for React, Vue, Svelte, and more give you framework-specific niceties (fast JSX/TSX compile, Vue SFC hot-swap, etc.) without manual wiring. Additionally, tools like TailwindCSS have developed their own Vite plugins to make configuration easier.
- **Explicit asset handling** – Images, fonts, and CSS are imported directly into your JavaScript files just like code. This keeps your build predictable and extremely optimized.

### Installation

Before we get started, you'll need to have [Node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/) installed on your machine.

- **Create a Directory for Your Project** - You can of course do it from your OS’s file explorer or from your terminal:

```bash
mkdir my-vite-app
cd my-vite-app
```

- **Open the Directory with Visual Studio Code** - You can do it from within VS Code or, if you have it configured, you can open the directory with:

```bash
code .
```

- **Install Vite** - In the terminal, run:

```bash
npm i -D vite@latest
```

### What happened?

We know that running `npm i <package-name>` will install that package, but there’s more to it. The `-D` just implies this is a development dependency, only to be used during development. In an empty directory, running that command will create 3 things:

- `node_modules`: a directory containing all the packages we install from `npm` but also, those packages’ dependencies. Say you need package `A` but it requires package `B`, well, you could find both in here. Currently, everything you find inside this directory is required in one way or another by Vite! ⚠️ We won't be editing any of the files in this folder AND we will also avoid pushing this directory to GitHub because it can get heeeeavy ⚠️
- `package.json` : This is an important file that contains a single JSON structure with different keys that will help us describe our project. From adding keys for the `author` , `license` and `description` of our project, to describing the dependencies of our project! Right now, the document only has a `devDependencies` listing Vite with a number, this number is the current version our project is using, this is important for maintenance and support in the future. We will go into more details below under the heading **Package Scripts**.
- `package-lock.json` : This file, similar to the previous one in many ways, contains the full dependency map. Package `A` needs package `B` and `C` and package `X` needs `B` ? Well, a map of what needs what is here! This will help us avoid installing packages if we already have them!

To simplify understanding what a dependency is, think of a dependency as a JavaScript module that another module needs. Sometimes those dependencies are internal because we own the code, sometimes they are external because we depend upon code in the `npm` registry.

### Project Setup

Now that Vite is installed, let’s create some source files for our app. Unlike some older bundlers that use a JavaScript file as the starting point, Vite actually treats your HTML file as the main entry point to your application. Vite will look at your index.html, find your script and style tags, and follow all your dependencies from there to build your app.

**Create the** **`index.html`** **File**

In the root of your project folder, create an **`index.html`** file:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>My First Vite App</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
  </body>
</html>
```

Create a new directory and name it `src`, it stands for `source` as in “source code”. In your `src` folder, create a `styles.css` file:

```css
h1 {
  color: hotpink;
  font-family: cursive;
}
```

**Create the** **`app.js`** **File**

Also in your `src` folder, create an `app.js` file:

```javascript
console.log("Hello world!");
```

**Update the** **`index.html`** **File**

Finally, update your `index.html` file to include the CSS and JS files we just created.

```diff-html
 <!doctype html>
 <html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>My First Vite App</title>
+   <link rel="stylesheet" href="/src/styles.css" />
+   <script type="module" src="/src/app.js"></script>
  </head>
  <body>
    <h1>Hello, World!</h1>
  </body>
 </html>
```

Cool, but now what?

### Package Scripts

Remember the `package.json` file that was created earlier when we installed Vite? You can think of this file as the "instruction manual" for your project.

It is an incredibly important file because it tells Node.js and npm everything they need to know about your app. It holds metadata (like your project's name and version) and keeps a strict list of your dependencies (like Vite). If you ever share this project with another developer, they just need your `package.json` file to know exactly what packages to install to make your code work on their machine.

Inside `package.json`, there is a very powerful section called `"scripts"`. Scripts are essentially custom command-line shortcuts. Instead of memorizing and typing out long, complex commands every time you want your project to do something, you can define a simple alias here. You then execute that alias in your terminal by typing `npm run <script-name>`. Let's set up the standard Vite commands.

**Update the** **`package.json`** **File**

Open your `package.json` and update the `"scripts"` object to look like this:

```diff-json
{
+ "name": "my-vite-app",
+ "scripts": {
+   "dev": "vite",
+   "build": "vite build",
+   "preview": "vite preview"
+ },
  "devDependencies": {
    "vite": "^8.0.0"
  }
}
```

Here is exactly what these new shortcuts do:

- `npm run dev`: This is the command you will use day-to-day. It starts Vite's local development server. It watches your source files for changes and instantly updates the browser so you can see your edits in real-time.
    
- `npm run build`: When you are completely finished writing your app and are ready to put it on the internet, you run this command. Vite will take all your raw source code, compress it, optimize it, and bundle it into a new folder (usually called `dist` for "distribution") that is fully prepped for a production web server. We should also avoid pushing `dist` to GitHub.
    
- `npm run preview`: After you build your app, this command boots up a local web server to serve those final, optimized production files. It lets you safely double check that your built app works perfectly before you actually deploy it to the live web.
    

Give it a go! In your terminal, run:

```bash
npm run dev
```

You should see Vite's lightning-fast server spin up in the terminal and provide a local URL (usually `http://localhost:5173`).

![[vite_image1.png]]

Open your browser and navigate to `http://localhost:5173`. Alternately, you can also `Ctrl+Click` (`Cmd+Click` on Mac OS) that link in the terminal to see your "Hello, World!" app in action!

![[vite_image2.png]]

Now you have a full-blown development environment!

In the next exercise, we’ll walk through creating a little application with this setup!