![[vite-deployment_image2.png]]![[vite-deployment_image2.png]]![[vite-deployment_image1.png]]![[vite-deployment_image1 1.png]]# 🧩 Deployment

Hello again! We just created an application with Vite powering our development environment but also bundling our assets. Now we are certain our application would work in production but need to release it!

Up until now, we’ve used GitHub pages to host our static websites, but up until now, we didn’t need an extra `build` step. GitHub pages works by simply taking our html file and serving it from its own servers.

We need a more comprehensive solution that would allow us to:

- Deploy from our codebase in GitHub
- Build our application
- Host the `dist` assets

[GitHub Actions](https://docs.github.com/en/actions/about-github-actions/understanding-github-actions) would fit the bill, but we’ll go over that later in the course. We don’t want to trivialise the effort and complexity that goes into setting these things up, but thankfully there’re platforms that offer what in the industry is known as `PaaS` or Platform as a Service. Meaning that they abstract the complexity of setting up and provisioning your own or a remote cloud infrastructure (with an `IaaS` provider, Infrastructure as a Service).

These platforms often-times have very generous free-tiers for personal and non-profit projects as their goal is to bring developers into their ecosystem. One of these providers, and the one we currently recommend you start with is [Render](https://dashboard.render.com/)

### Deploying a static website with Render

- Create a Render account by signing up with GitHub. You can also sign in using the other methods provided by Render but you'll need to enter GitHub credentials later on.
- From your [Dashboard](https://dashboard.render.com/), select `Deploy a Static Site` or click on the `+ New` dropdown on the top right of your dashboard and then select `Static Site`
- Render will then prompt you to `Connect Git Provider`. Choose `GitHub` and enter your credentials.
- If prompted, grant Render access to your GitHub repositories

![[vite-deployment_image1.png]]

- You should then see a list of your repos. Click on the repo that you'd like to deploy.

![[vite-deployment_image2.png]]

- Let’s configure it like so:
    - **Name:** Render automatically assigns a name for your static site, but you can of course change it.
    - **Branch:** The branch Render will pull code from and assume as production. In this case, that would be the `main` branch.
    - **Build Command:** Already autofilled for you. This contains the commands that Render will need to run to create the production code. Remember, our repo only contains the source code so we need to instruct Render to first install all the necessary packages (it will refer to `package.json`) and then run the build command.
    - **Publish directory:** The directory where Render can find the production code once the build process has been completed. That would be the `dist` folder.

![[vite-deployment_image3.png]]

- Scroll down and click `Deploy Static Site`.
    
- It might take a while, but eventually you’ll see some logs from the building process.
    
    - They clone your GitHub repository
    - They check out the latest commit
    - They set up the remote machine environment
    - They run your build command
        - `npm install` to install dependencies
        - `npm run build` to bundle the app
    - Profit: `Your site is live 🎉`. You should see your live link on the top of your screen.
    - Check out ours: [https://my-fav-locations.onrender.com/](https://my-fav-locations.onrender.com/)
- By default, whenever you integrate new changes into `main` render will trigger a build process to keep your site up to date. Learn more about this and more in [their official documentation](https://docs.render.com/deploys)
    
- To test this out, you can try to make a few changes locally, maybe one more location and then merge that to your main branch. Ideally, you should create a new branch, make the change, commit and push to GitHub and then finally create a Pull Request to merge the changes into your main branch.