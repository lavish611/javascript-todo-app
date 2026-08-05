let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// CREATE

addBtn.addEventListener("click", () => {
  let text = taskInput.value.trim();

  if (text === "") return;

  let task = {
    id: Date.now(),
    text: text,
    completed: false,
  };

  tasks.push(task);

  saveTasks();

  renderTasks();

  taskInput.value = "";
});

// READ

function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;

    if (currentFilter === "completed") return task.completed;

    return true;
  });

  filteredTasks.forEach((task) => {
    let li = document.createElement("li");

    li.innerHTML = `

        <span class="${task.completed ? "completed" : ""}">
        ${task.text}
        </span>

        <div>

        <button class="complete" data-id="${task.id}">
        ✔
        </button>


        <button class="delete" data-id="${task.id}">
        ❌
        </button>


        </div>

        `;

    taskList.appendChild(li);
  });
}

// DELETE + UPDATE
taskList.addEventListener("click", (e) => {
  let id = Number(e.target.dataset.id);

  // delete

  if (e.target.classList.contains("delete")) {
    tasks = tasks.filter((task) => task.id !== id);
  }

  // update status

  if (e.target.classList.contains("complete")) {
    tasks = tasks.map((task) => {
      if (task.id === id) {
        task.completed = !task.completed;
      }

      return task;
    });
  }

  saveTasks();

  renderTasks();
});

// FILTER

document.querySelector(".filters").addEventListener("click", (e) => {
  currentFilter = e.target.dataset.filter;

  renderTasks();
});

// LOCAL STORAGE

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

renderTasks();
