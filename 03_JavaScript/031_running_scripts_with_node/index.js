// Remember when you installed Node.js before your first project? That was so the Claude harness could work. Now it's time to use Node.js directly: let's run a simple program with it using Visual Studio Code (VS Code). You can use any of the exercises you've worked on or create a new JavaScript file with some code. Follow these steps:

// # Create or Select a JavaScript File

// You can either download one of the exercises you've already worked on or create a new file.
// For a new file, open your text editor and write some simple JavaScript code. For example, create a file named hello.js with the following content:

console.log("Hello, Node.js!");

// # Open the Directory with Visual Studio Code

//  * Open your terminal (Command Prompt for Windows, Terminal for macOS/Linux).
//  * Use the cd command to navigate to the directory where your JavaScript file is located. For example, if your file is in a folder named projects, you would type:

// cd path/to/your/projects

//  * Once you are in the correct directory, open Visual Studio Code by typing:

// code

// This command will open VS Code in the current directory only if you’ve enabled this feature.

// # Run the JavaScript File in VS Code

//  * In Visual Studio Code, open the built-in terminal by going to View > Terminal or by pressing Ctrl+J (Windows/Linux) or Cmd+J (macOS).
//  * Make sure the terminal is in the correct directory where your file is located. If not, navigate to the directory using the cd command.
//  * Run your JavaScript file with Node.js by typing:

// node name_of_your_file.js

//  * Replace name_of_your_file.js with the actual name of your file. For example:

// node hello.js

//  * Note: You will only see output if your code includes statements that write to the console, like console.log().

// # Experiment with More Files

//  * Try running all the exercises you have completed in this manner.
//  * Experiment by creating new scripts and running them with Node.js. For example, create a file named sum.js with the following content:

let a = 5;
let b = 10;
console.log("The sum is:", a + b);

//  * Navigate to the directory where sum.js is located in VS Code and run it:

// node sum.js

//  * You should see the output:

// The sum is: 15

// See? In a nutshell, Node allows us to run JS code outside a browser! This means now we can use JS as a server-side language like Python or Java, but more importantly, that we can build any kind of applications using web technologies!

// By practicing these steps, you'll become comfortable running JavaScript files with Node.js. This will become more common as we advance through the bootcamp.