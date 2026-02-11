let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let list = document.getElementById("taskList");

let container = document.querySelector(".container");

let info = document.createElement("div");
info.className = "task-info";
container.appendChild(info);

let storedData = localStorage.getItem("tasks");
let tasks = storedData ? JSON.parse(storedData) : [];

function saveData() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter() {
    let total = tasks.length;
    let completed = tasks.filter(function(t) {
        return t.done;
    }).length;

    info.textContent = "Total: " + total + " | Completed: " + completed;
}

function renderTasks() {
    list.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {
        let li = document.createElement("li");
        li.textContent = tasks[i].text;

        if (tasks[i].done) {
            li.classList.add("completed");
        }

        li.addEventListener("click", function () {
            tasks[i].done = !tasks[i].done;
            saveData();
            renderTasks();
        });

        let btnGroup = document.createElement("div");

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit";

        editBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            let newText = prompt("Edit task:", tasks[i].text);

            if (newText !== null && newText.trim() !== "") {
                tasks[i].text = newText.trim();
                saveData();
                renderTasks();
            }
        });

        let delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.className = "delete";

        delBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            tasks.splice(i, 1);
            saveData();
            renderTasks();
        });

        btnGroup.appendChild(editBtn);
        btnGroup.appendChild(delBtn);

        li.appendChild(btnGroup);
        list.appendChild(li);
    }

    updateCounter();
}

addBtn.addEventListener("click", function () {
    let value = input.value.trim();

    if (value !== "") {
        tasks.push({
            text: value,
            done: false
        });

        saveData();
        renderTasks();
        input.value = "";
    }
});

input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addBtn.click();
    }
});

renderTasks();
