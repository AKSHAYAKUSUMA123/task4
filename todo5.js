let list = document.getElementById("list");


window.onload = function () {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => addToUI(task));
};

function addTask() {
  let task = document.getElementById("task").value;

  if (task === "") {
    alert("Please enter a task");
    return;
  }

  addToUI(task);

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  document.getElementById("task").value = "";
}

function addToUI(task) {
  let li = document.createElement("li");
  li.innerText = task;
  list.appendChild(li);
}