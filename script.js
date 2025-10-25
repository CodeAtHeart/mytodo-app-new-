// Elements
const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

// Add task
addBtn.addEventListener("click", addTodo);
todoInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addTodo();
  }
});

function addTodo() {
  const taskText = todoInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }
  const li = document.createElement("li");
  li.textContent = taskText;

  // Toggle completed on click
  li.addEventListener("click", function() {
    li.classList.toggle("completed");
  });

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✕";
  deleteBtn.classList.add("deleteBtn");
  deleteBtn.addEventListener("click", function(e) {
    e.stopPropagation();  // prevent toggling completed when deleting
    todoList.removeChild(li);
  });
  li.appendChild(deleteBtn);

  todoList.appendChild(li);

  todoInput.value = "";
  todoInput.focus();
}
