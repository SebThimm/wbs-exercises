# ![📖](https://s.w.org/images/core/emoji/17.0.2/svg/1f4d6.svg) Setup with Vite

Setting up Vite completely from scratch was the perfect first stop on our "build tool tour." Doing it manually let us see exactly what a bundler does (compile, bundle, serve, hot-reload) and how it wires everything together through the package.json. But as we step into the world of React, which requires a bit more configuration for things like JSX and framework-specific tricks, we don't want to build our environment by hand every single time. Now that we understand the magic behind the curtain, we can leverage Vite's automated scaffolding to set up our perfect React environment in seconds.

### Examples in our Coding Playground/LMS

All the React examples you’ll find embedded in the LMS can be downloaded. Doing so will give you a project that’s preconfigured using Vite. The only thing you need to do to run it is:

- Extract the `.zip` file and save it wherever you want
- Open project in VS Code

```bash
npm i && npm run dev
```

- Profit ![🎉](https://s.w.org/images/core/emoji/17.0.2/svg/1f389.svg)

### How to Set Up a New React App with Vite

Setting up a new React app with Vite is straightforward and involves the following steps:

- **Create a New Project**: Use the command line to create a new project.
    
    ```shell
    npm create vite@latest my-react-app -- --template react
    cd my-react-app
    ```
    
    Let's break down that command really quickly:
    
    - **`my-react-app`**: This is the name of the directory Vite will automatically create for your project. You can change this to whatever you want your project to be named!
    - **`-- --template react`**: This tells Vite exactly which starter template to use. The first `--` makes sure npm passes the rest of the command directly to Vite's scaffolding tool, and `--template react` tells it to wire everything up specifically for a standard React application.
- **The Installation Prompt**: Vite will prompt you with the question: `Install with npm and start now?`
    
    - **If you select "Yes"**: Vite will not only create all the necessary React files and directories, but it will also automatically download your Node packages and instantly boot up the development server for you. Keep in mind that because this terminal is now actively running the development server, you cannot continue to use it for your usual commands. If you need to run other commands (like `git add` or `code .`), you will need to open a new terminal window or tab!
    - **If you select "No"**: Vite will simply scaffold the project files and stop there. Either option is perfectly fine! Just remember that if you select "No", you _must_ manually install your packages. Navigate to the folder first by running `cd my-react-app`, install packages by running `npm install` (or `npm i`) and then start the development server by running `npm run dev`.
- **Build for Production**: When you're ready to build your application for production, use the following command:
    
    ```shell
    npm run build
    ```
    
- **Preview the Production Build**: Optionally, you can preview the production build locally to ensure everything works as expected.
    
    ```shell
    npm run preview
    ```
    

By following these steps, you can quickly set up and start developing a React application with Vite, benefiting from its fast development environment and optimized build process. For more detailed documentation, [go here](https://vitejs.dev/guide/#scaffolding-your-first-vite-project)