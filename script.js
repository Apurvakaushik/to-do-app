// 🌿 Gentle To-Do App
// Written like a human friend is guiding you, not a machine 😉

const inputBox = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clearBtn = document.getElementById("clearBtn");

// Add new task
addBtn.addEventListener("click", () => {
  const taskText = inputBox.value.trim();
  if (taskText === "") {
    alert("🌸 Please write something first.");
    return;
  }

  // Create a new list item
  const li = document.createElement("li");
  li.textContent = taskText;

  // Add a delete button inside li
  const delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.title = "Delete this task";
  li.appendChild(delBtn);

  // When delete clicked → remove the task
  delBtn.addEventListener("click", () => {
    li.remove();
  });

  // Append new task into the list
  taskList.appendChild(li);

  // Clear input box after adding
  inputBox.value = "";
});

// Clear all tasks
clearBtn.addEventListener("click", () => {
  taskList.innerHTML = "";
});
