console.log("script loaded");
const tasks = [
  { id: 1, title: "Plan next sprint", priority: "low", status: "todo", dueDate: "22 Dec" },
  { id: 2, title: "Write project README", priority: "medium", status: "todo", dueDate: "18 Dec" },
  { id: 3, title: "Fix login page bug", priority: "high", status: "todo", dueDate: "16 Dec" },
  { id: 4, title: "Design dashboard layout", priority: "high", status: "doing", dueDate: "17 Dec" },
  { id: 5, title: "Review pull requests", priority: "medium", status: "doing", dueDate: "19 Dec" },
  { id: 6, title: "Set up Git repository", priority: "low", status: "done", dueDate: "14 Dec" }
];
const statuses = ["todo", "doing", "done"];

function createCard(task) {
  const card = document.createElement("article");
  card.className = "task-card";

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
      return task.status === status;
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

  render();
});