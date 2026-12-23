const STORAGE_KEY = "taskflow.tasks";

const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const emptyState = document.querySelector("#emptyState");
const submitButton = document.querySelector("#submitButton");
const formTitle = document.querySelector("#formTitle");
const filters = document.querySelectorAll(".filter");

let tasks = loadTasks();
let activeFilter = "all";
let editingId = null;

document.querySelector("#today").textContent = new Intl.DateTimeFormat("en", {
  weekday: "short", month: "short", day: "numeric", year: "numeric"
}).format(new Date());

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";
  const visibleTasks = tasks.filter(task =>
    activeFilter === "all" ||
    (activeFilter === "pending" && !task.completed) ||
    (activeFilter === "completed" && task.completed)
  );

  visibleTasks.forEach(task => {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.title} as completed`);
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.title;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => startEdit(task.id));

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    actions.append(editButton, deleteButton);
    item.append(checkbox, text, actions);
    taskList.append(item);
  });

  emptyState.style.display = visibleTasks.length ? "none" : "block";
  document.querySelector("#totalCount").textContent = tasks.length;
  document.querySelector("#pendingCount").textContent = tasks.filter(t => !t.completed).length;
  document.querySelector("#completedCount").textContent = tasks.filter(t => t.completed).length;
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) return;

  if (editingId) {
    tasks = tasks.map(task => task.id === editingId ? { ...task, title } : task);
    editingId = null;
    formTitle.textContent = "Add a task";
    submitButton.textContent = "Add task";
  } else {
    tasks.unshift({ id: createId(), title, completed: false });
  }

  saveTasks();
  taskForm.reset();
  renderTasks();
  taskInput.focus();
});

function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function toggleTask(id) {
  tasks = tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task);
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  if (editingId === id) cancelEdit();
  saveTasks();
  renderTasks();
}

function startEdit(id) {
  const task = tasks.find(item => item.id === id);
  if (!task) return;
  editingId = id;
  taskInput.value = task.title;
  formTitle.textContent = "Update task";
  submitButton.textContent = "Save changes";
  taskInput.focus();
}

function cancelEdit() {
  editingId = null;
  taskForm.reset();
  formTitle.textContent = "Add a task";
  submitButton.textContent = "Add task";
}

filters.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filters.forEach(filter => filter.classList.toggle("active", filter === button));
    renderTasks();
  });
});

renderTasks();
