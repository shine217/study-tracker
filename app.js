const STORAGE_KEY = "study-tracker-tasks";

let tasks = [];
try {
  tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
} catch (e) {
  tasks = [];
}

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const summary = document.getElementById("summary");
const empty = document.getElementById("empty");
const clearDone = document.getElementById("clear-done");

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render() {
  list.textContent = "";
  tasks.forEach(function (task, index) {
    const li = document.createElement("li");
    li.className = "item" + (task.done ? " done" : "");

    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.addEventListener("change", function () {
      tasks[index].done = box.checked;
      save();
      render();
    });

    const text = document.createElement("span");
    text.className = "text";
    text.textContent = task.text;

    const del = document.createElement("button");
    del.type = "button";
    del.className = "del";
    del.textContent = "删除";
    del.addEventListener("click", function () {
      tasks.splice(index, 1);
      save();
      render();
    });

    li.append(box, text, del);
    list.append(li);
  });

  const doneCount = tasks.filter(function (t) { return t.done; }).length;
  summary.textContent = "共 " + tasks.length + " 项，已完成 " + doneCount + " 项";
  empty.hidden = tasks.length > 0;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  tasks.push({ text: value, done: false });
  input.value = "";
  save();
  render();
});

clearDone.addEventListener("click", function () {
  tasks = tasks.filter(function (t) { return !t.done; });
  save();
  render();
});

render();
