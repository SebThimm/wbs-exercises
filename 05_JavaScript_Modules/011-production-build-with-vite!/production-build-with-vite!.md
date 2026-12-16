# 🧩 Production build with Vite!

So now you have an application that works on your development environment, but you had that before, so what’s this bundling thing?

Open your `my-vite-app` project in VS Code and make sure there’re no pending changes that haven’t been committed.

Now run `npm run build`. Your terminal should output something similar to the screenshot below.

![[vite-production_image1.png]]

What this output means is that Vite has just bundled your application. By default it creates a `dist` directory for all your static assets (HTML, CSS, JS and even images). `dist` stands for `distributable` , implying that this is the optimized version you can release to production. But why, what makes it special?

In the file explorer in VS Code, go to the `dist` directory and locate `index.html`. This file looks almost identical to the one you have at the root level of your project, but look closely at the `<script>` and `<link>` tags. They are now pointing to CSS and JS files tucked inside a new `assets` directory, and the filenames have a string of random characters (a hash) attached to them! While Vite leaves your HTML formatting mostly intact, it rewrites these paths so the browser knows exactly where to find your optimized code.

Now, open the `dist/assets` directory, locate the generated JS file, and open it. Here is where the real optimization happens! This automatically generated JavaScript file looks completely unreadable, no new lines, no unnecessary white spaces. Vite aggressively minifies this file, going as far as to shorten your variable names to single letters to save bits! Most importantly, it took all the code we imported from Leaflet and perfectly combined it with our custom code into this single file.

Most of the code is Leaflet’s, with only a fraction towards the end being our custom code for our implementation. And although our JS file is now only 150kB, imagine what could happen with massive applications with millions of lines of code! These optimisations exist for a reason.

There are other optimisations that we cannot see. For example, by default Vite outputs JavaScript code as per the latest ECMAScript definition which means only the most modern web browsers could run our apps if they contain ultra modern syntax and objects. In order to address this, bundlers will give you the option to define a target JavaScript version you want to convert your code into, in a process called transpilation, or even a list of browsers you want to support in case you have a lot of friends running Internet Explorer 6! Jokes aside, having this flexibility is super important!

Before we deploy our application to the internet, let’s try it locally to ensure the build works perfectly. Remember that `preview` script we added to our `package.json` earlier? That's exactly what it's for!

![[vite-production_image2.png]]

Now, you can navigate to `http://localhost:4173` and experience your app as your users would.