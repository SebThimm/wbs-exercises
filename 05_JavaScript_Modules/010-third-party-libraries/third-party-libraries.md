# 🧩 Third-party libraries

We are going to pick up from where we left with our Vite setup!

**Goal:**

1. Integrating third-party libraries from `npm`
2. Creating a simple app to show markers on a map!

**Setup:**

- If you closed the `my-vite-app` project, open it up again on VS Code.
- We need to make sure that the `node_modules` or the `dist` folder doesn't get pushed to your git repo. Create a new file in the root of your project called `.gitignore` and add the following contents:

```bash
node_modules/
dist/
```

- Initialise a `git` repository
- Add all changes and commit. We are doing this so we can build our new map feature on top of a clean "save point." Having this initial commit gives us a safe place to go back to if something goes wrong.
- We will create an application that will show points in a map with the help of an Open Source mapping library called [Leaflet.js](https://leafletjs.com/)

**Instructions:**

- Let's install Leaflet. Run the following command in your terminal to install our mapping library:
    
    ```bash
    npm i leaflet
    ```
    
- Install Tailwind because we can! We need to install Tailwind CSS and its official Vite plugin as development dependencies:
    
    ```bash
    npm i -D tailwindcss @tailwindcss/vite
    ```
    
- If you check your `package.json`, you’ll see Leaflet is now added under `dependencies` (since our app needs it to run), and the Tailwind packages are under `devDependencies`.
    
- Let’s configure **Tailwind** first so we have it working dynamically during development. All the instructions listed here [come from the official Tailwind Vite guide](https://www.google.com/search?q=https://tailwindcss.com/docs/installation/framework-guides/vite).
    
- Vite uses its own configuration file. Create a file named `vite.config.js` at the absolute root of your project. This file tells Vite to load the Tailwind plugin:
    
    ```javascript
    import { defineConfig } from "vite";
    import tailwindcss from "@tailwindcss/vite";
    
    export default defineConfig({
      plugins: [tailwindcss()],
    });
    ```
    
- Finally, replace all the contents of your `src/styles.css` with this single line to inject Tailwind into your app:
    
    ```diff-css
    - h1 {
    - color: hotpink;
    - font-family: cursive;
    - }
    + @import 'tailwindcss';
    ```
    
- You can now use Tailwind! Let's update our `index.html` to add some basic styling and prepare a container for our map
    

```diff-html
 <!DOCTYPE html>
 <html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>My First Vite App</title>
    <link rel="stylesheet" href="/src/styles.css" />
    <script type="module" src="/src/app.js"></script>
  </head>
- <body>
+ <body class="container mx-auto bg-slate-300">
-   <h1>Hello, World!</h1>
+   <h1 class="text-2xl text-center">My favourite locations</h1>
+   <div id="map" class="h-[80vh]"></div>
  </body>
</html>
```

- At this point, let’s commit our changes in Git so we have a safe save point.
    
- Let’s create our map! As you can see in the HTML file above, we've already created a `div` with an `id` of `map`. This gives Leaflet an anchor point to draw the map on the screen.
    
- In `app.js` we need to import `Leaflet`. We also need to import Leaflet's required CSS, which Vite allows us to do directly inside our JavaScript file! Replace the contents of your app.js with this:
    

```diff-javascript
- console.log('Hello world!');
+ import Leaflet from 'leaflet';
+ import 'leaflet/dist/leaflet.css';

+ console.log(Leaflet);
```

- Now we create our map. Read the comments for clarification. Remember, the scope of this exercise is understanding the rich ecosystem of third-party libraries, not becoming an expert in each and every one!

```diff-javascript
import Leaflet from 'leaflet'; // import everything from leaflet
import 'leaflet/dist/leaflet.css'; // import leaflet css

- console.log(Leaflet);
+ const WBS = [52.457131, 13.54007]; // WBS coordinates
+ const map = Leaflet.map('map').setView(WBS, 13); // create a map object with a center and zoom level

// There is often an issue with bundlers finding the default marker icon, so we + create a new one pointing to a web URL
+ const markerIcon = Leaflet.icon({
+  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
+  iconAnchor: [10, 20],
+ });
+ Leaflet.marker(WBS, { icon: markerIcon }).addTo(map); // add a marker to the map at the WBS coordinates

// add a tile layer to the map, the tiles are those images that make up the map
+ Leaflet.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
+  maxZoom: 19,
+  attribution: '&copy; <a href="https://google.com" target="_blank">Google</a>',
+ }).addTo(map);
```

- Let us commit!

**Now, our custom points!**

We want to show as many markers as locations we have! Let's add an array of data and loop through it.

- First, create an array at the bottom of your `app.js` file and name it `myLocations`. If you need inspiration, here are some famous spots:

```javascript
const myLocations = [
  {
    name: "WBS CODING SCHOOL",
    location: [52.457131, 13.54007],
    description: "The best coding school in the world",
  },
  {
    name: "Alexanderplatz",
    location: [52.521918, 13.413215],
    description: "The most famous square in Berlin",
  },
  {
    name: "Brandenburg Gate",
    location: [52.516275, 13.377704],
    description: "The most famous gate in Berlin",
  },
  {
    name: "Berlin Wall",
    location: [52.507541, 13.39032],
    description: "The most famous wall in Berlin",
  },
];
```

- Next, instead of writing `Leaflet.marker` four different times, a simple `forEach` loop will do the heavy lifting for us! Add this right below your array

```javascript
// Add markers to the map with a popup
myLocations.forEach((location) => {
  Leaflet.marker(location.location, { icon: markerIcon })
    .bindPopup(location.description)
    .addTo(map);
});
```

- Your map now contains the markers! However, you might notice the map is still set to the initial zoom level we gave it earlier, meaning some markers might be hidden off-screen unless you manually drag the map. This bit of code will fix it by automatically adjusting the camera to fit all our locations:

```javascript
// Set the view to the bounds of all markers
const bounds = Leaflet.latLngBounds(
  myLocations.map((location) => location.location),
);
map.fitBounds(bounds);
```

- Commit your amazing work!

[You can find a complete implementation of this app right here](https://github.com/WebDev-WBSCodingSchool/my-vite-app)
