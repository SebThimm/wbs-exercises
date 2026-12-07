// accessing elements
// const header = document.getElementById("main-header")
// const header = document.getElementsByClassName("header-1")
// const header = document.getElementsByTagName("h1")

// const header = document.querySelector("body h1")
// const header = document.querySelector(".header-1")
const header = document.querySelector("#main-header");
// const listItems = document.querySelectorAll("li")

// adding new or updating text
header.innerText = "Hello World!";
// header.textContent = "Hello World!"

// change the style
header.style.color = "red";

const paragraph = document.querySelector("p");

// paragraph.className = "paragraph-text"

paragraph.classList.add("paragraph-text");
// paragraph.classList.remove("paragraph-text")

const textInput = document.querySelector("#events-example input");
const previewParagraph = document.querySelector("#events-example p");
const toggleButton = document.querySelector("#events-example button");

textInput.addEventListener("input", (e) => {
  //   const value = textInput.value;
  const value = e.target.value;
  previewParagraph.innerText = value;
});

toggleButton.addEventListener("click", (e) => {
  toggleButton.innerText = toggleButton.innerText === "Hide" ? "Show" : "Hide";
  previewParagraph.classList.toggle("hidden");
});

const form = document.querySelector("form");
const list = document.querySelector("ul");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = e.target.elements.task.value;

  const taskItem = document.createElement("li");
  const task = document.createElement("span");
  const deleteBtn = document.createElement("button");

  task.innerText = value;
  deleteBtn.innerText = "delete";

  deleteBtn.addEventListener("click", (e) => {
    taskItem.remove();
  });

  list.appendChild(taskItem);
  taskItem.appendChild(task);
  taskItem.appendChild(deleteBtn);

  e.target.elements.task.value = "";
});
