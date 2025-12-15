const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Ngarko detyrat nga LocalStorage
document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {
  const task = taskInput.value.trim();
  if (task === "") return;

  addTaskToDOM(task);
  saveTask(task);

  taskInput.value = "";
}

function addTaskToDOM(task) {
  const li = document.createElement("li");
  li.textContent = task;
  taskList.appendChild(li);
}

function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => addTaskToDOM(task));
}