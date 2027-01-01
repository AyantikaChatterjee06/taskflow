const STORAGE_KEY = "taskflow-tasks";
function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

let tasks = loadTasks();
const statuses = ["todo", "doing", "done"];
let searchQuery = "";

function createCard(task) {
  const card = document.createElement("article");
  card.className = "task-card";
  card.draggable = true;
  card.dataset.id = task.id;

  const priorityLabel = task.priority.charAt(0).toUpperCase() + task.priority.slice(1);
  const position = statuses.indexOf(task.status);
  const leftDisabled = position === 0 ? "disabled" : "";
  const rightDisabled = position === statuses.length - 1 ? "disabled" : "";

  card.innerHTML = `
    <h3 class="task-title"></h3>
    <div class="task-meta">
      <span class="priority priority-${task.priority}">${priorityLabel}</span>
      <span class="due-date">${task.dueDate ? "Due " + task.dueDate : "No due date"}</span>
    </div>
    <div class="task-actions">
      <button class="action-button" data-action="left" data-id="${task.id}" aria-label="Move task left" ${leftDisabled}>&larr;</button>
      <button class="action-button" data-action="right" data-id="${task.id}" aria-label="Move task right" ${rightDisabled}>&rarr;</button>
      <button class="action-button delete-button" data-action="delete" data-id="${task.id}" aria-label="Delete task">&times;</button>
    </div>
  `;

  card.querySelector(".task-title").textContent = task.title;
  return card;
}

function render() {
  statuses.forEach(function (status) {
    const column = document.getElementById(status);
    const list = column.querySelector(".task-list");
    const count = column.querySelector(".count");

    list.innerHTML = "";

    const columnTasks = tasks.filter(function (task) {
      return task.status === status && task.title.toLowerCase().includes(searchQuery);;
    });

    columnTasks.forEach(function (task) {
      list.appendChild(createCard(task));
    });

    count.textContent = "(" + columnTasks.length + ")";
  });
}

render();
const form = document.querySelector(".task-form");
const titleInput = document.getElementById("task-title");
const priorityInput = document.getElementById("task-priority");
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  if (title === "") {
    titleInput.focus();
    return;
  }

  const newTask = {
    id: Date.now(),
    title: title,
    priority: priorityInput.value,
    status: "todo",
    dueDate: ""
  };

  tasks.push(newTask);
  saveTasks();
  render();

  form.reset();
  titleInput.focus();
});
const board = document.querySelector(".board");

board.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;
  const index = tasks.findIndex(function (task) {
    return task.id === id;
  });
  if (index === -1) return;

  if (action === "delete") {
    if (confirm("Delete this task?")) {
      tasks.splice(index, 1);
    }
  } else {
    const position = statuses.indexOf(tasks[index].status);
    const newPosition = action === "right" ? position + 1 : position - 1;
    if (newPosition < 0 || newPosition >= statuses.length) return;
    tasks[index].status = statuses[newPosition];
  }
  saveTasks();
  render();
});
const importButton = document.getElementById("import-button");
const statusMessage = document.getElementById("status-message");

async function importSampleTasks() {
  importButton.disabled = true;
  importButton.textContent = "Importing...";
  statusMessage.textContent = "";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
    if (!response.ok) {
      throw new Error("Request failed with status " + response.status);
    }

    const todos = await response.json();
    const priorities = ["low", "medium", "high"];

    const imported = todos.map(function (todo, index) {
      return {
        id: Date.now() + index,
        title: todo.title,
        priority: priorities[index % priorities.length],
        status: todo.completed ? "done" : "todo",
        dueDate: ""
      };
    });

    tasks.push(...imported);
    saveTasks();
    render();
    statusMessage.textContent = "Imported " + imported.length + " sample tasks.";
  } catch (error) {
    statusMessage.textContent = "Could not import tasks. Check your internet connection and try again.";
  } finally {
    importButton.disabled = false;
    importButton.textContent = "Import sample tasks";
  }
}

importButton.addEventListener("click", importSampleTasks);
const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", function () {
  searchQuery = searchInput.value.trim().toLowerCase();
  render();
});
function clearHighlights() {
  document.querySelectorAll(".column.drag-over").forEach(function (column) {
    column.classList.remove("drag-over");
  });
}

board.addEventListener("dragstart", function (event) {
  const card = event.target.closest(".task-card");
  if (!card) return;
  event.dataTransfer.setData("text/plain", card.dataset.id);
  event.dataTransfer.effectAllowed = "move";
  card.classList.add("dragging");
});

board.addEventListener("dragend", function () {
  document.querySelectorAll(".dragging").forEach(function (card) {
    card.classList.remove("dragging");
  });
  clearHighlights();
});

board.addEventListener("dragover", function (event) {
  const column = event.target.closest(".column");
  if (!column) return;
  event.preventDefault();
  column.classList.add("drag-over");
});

board.addEventListener("dragleave", function (event) {
  const column = event.target.closest(".column");
  if (column && !column.contains(event.relatedTarget)) {
    column.classList.remove("drag-over");
  }
});

board.addEventListener("drop", function (event) {
  const column = event.target.closest(".column");
  if (!column) return;
  event.preventDefault();
  clearHighlights();

  const id = Number(event.dataTransfer.getData("text/plain"));
  const task = tasks.find(function (t) {
    return t.id === id;
  });
  if (!task || task.status === column.id) return;

  task.status = column.id;
  saveTasks();
  render();
});