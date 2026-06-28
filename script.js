// script.js

let tasksData = {};
let dragElement = null;

const todo = document.getElementById("todo");
const progress = document.getElementById("progress");
const done = document.getElementById("done");

const columns = [todo, progress, done];

// Modal elements
const toggleModalButton = document.getElementById("toggle-modal");
const modal = document.querySelector(".modal");
const modalbg = document.querySelector(".modal .bg");
const addTaskButton = document.getElementById("add-new-task");
const taskTitleInput = document.getElementById("task-title-input");
const taskDescInput = document.getElementById("task-desc-input");

// --- Functions ---

// Update task counts and save to localStorage
function updateTasksData() {
  columns.forEach((col) => {
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".right");
    count.innerText = tasks.length;

    tasksData[col.id] = Array.from(tasks).map((t) => ({
      title: t.querySelector("h2").innerText,
      desc: t.querySelector("p").innerText,
    }));
  });

  localStorage.setItem("tasks", JSON.stringify(tasksData));
}

// Create a task div element
function createTaskElement(title, desc) {
  const div = document.createElement("div");
  div.classList.add("task");
  div.setAttribute("draggable", "true");
  div.innerHTML = `<h2>${title}</h2>
<p>${desc}</p>
<button class="delete-btn">Delete</button>
`;

  // Drag event
  div.addEventListener("dragstart", () => {
    dragElement = div;
  });

  // Delete button
  div.querySelector(".delete-btn").addEventListener("click", () => {
    div.remove();
    updateTasksData();
  });

  return div;
}

// Add drag events to a column
function addDragEvents(column) {
  column.addEventListener("dragenter", (e) => {
    e.preventDefault();
    column.classList.add("hover-over");
  });

  column.addEventListener("dragleave", (e) => {
    e.preventDefault();
    column.classList.remove("hover-over");
  });

  column.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  column.addEventListener("drop", (e) => {
    e.preventDefault();
    if (dragElement) {
      column.appendChild(dragElement);
      column.classList.remove("hover-over");
      dragElement = null;
      updateTasksData();
    }
  });
}

// Load tasks from localStorage
function loadTasks() {
  const data = JSON.parse(localStorage.getItem("tasks") || "{}");
  for (const colId in data) {
    const column = document.getElementById(colId);
    if (!column) continue;

    data[colId].forEach((task) => {
      const taskDiv = createTaskElement(task.title, task.desc);
      column.appendChild(taskDiv);
    });
  }
  updateTasksData();
}

// --- Event Listeners ---

// Modal toggle
toggleModalButton.addEventListener("click", () => {
  modal.classList.toggle("active");
});

// Click outside modal to close
modalbg.addEventListener("click", () => {
  modal.classList.remove("active");
});

// Add new task
addTaskButton.addEventListener("click", () => {
  const title = taskTitleInput.value.trim();
  const desc = taskDescInput.value.trim();

  if (!title) return alert("Please enter a task title");

  const taskDiv = createTaskElement(title, desc);
  todo.appendChild(taskDiv);

  taskTitleInput.value = "";
  taskDescInput.value = "";

  modal.classList.remove("active");
  updateTasksData();
});

// Initialize drag events on all columns
columns.forEach(addDragEvents);

// Load saved tasks on page load
loadTasks();
