const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage when page loads
window.onload = loadTasks;

function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").textContent,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  storedTasks.forEach(task => {
    createTaskElement(task.text, task.completed);
  });
}

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }
  createTaskElement(taskText, false);
  saveTasks();
  taskInput.value = "";
}

function createTaskElement(text, completed) {
  const li = document.createElement("li");

  // Toggle complete on click
  li.addEventListener("click", function (e) {
    if (e.target.tagName !== "BUTTON") {
      li.classList.toggle("completed");
      saveTasks();
    }
  });

  // Add task text
  const span = document.createElement("span");
  span.textContent = text;
  li.appendChild(span);

  // Mark completed if loaded as completed
  if (completed) li.classList.add("completed");

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = function () {
    taskList.removeChild(li);
    saveTasks();
  };
  li.appendChild(deleteBtn);

  // Add to list
  taskList.appendChild(li);
}

// Enter key adds task
taskInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});
