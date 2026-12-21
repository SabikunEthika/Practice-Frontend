// 1. Select HTML elements

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskFilter = document.getElementById("taskFilter");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const pendingCount = document.getElementById("pendingCount");
const emptyMessage = document.getElementById("emptyMessage");


// 2. Create an empty array to store tasks

let tasks = [];

let nextId = 1;


// 3. Add a new task

taskForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") {
        return;
    }

    const newTask = {
        id: nextId,
        text: text,
        completed: false
    };

    nextId++;

    tasks.push(newTask);

    taskInput.value = "";

    renderTasks();

});


// 4. Change task completion status

function toggleTask(id) {

    for (const task of tasks) {

        if (task.id === id) {

            task.completed = !task.completed;

        }

    }

    renderTasks();

}


// 5. Delete a task

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    renderTasks();

}


// 6. Filter tasks

function getFilteredTasks() {

    const filter = taskFilter.value;

    if (filter === "completed") {

        return tasks.filter(task => task.completed === true);

    }

    if (filter === "pending") {

        return tasks.filter(task => task.completed === false);

    }

    return tasks;

}


// 7. Update task statistics

function updateStatistics() {

    const total = tasks.length;

    let completed = 0;

    for (const task of tasks) {

        if (task.completed === true) {

            completed++;

        }

    }

    const pending = total - completed;

    totalCount.textContent = total;
    completedCount.textContent = completed;
    pendingCount.textContent = pending;

}


// 8. Display tasks on the webpage

function renderTasks() {

    taskList.innerHTML = "";

    const filteredTasks = getFilteredTasks();

    if (filteredTasks.length === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

    }


    filteredTasks.forEach(task => {

        // Create list item

        const li = document.createElement("li");

        li.classList.add("task-item");


        // Create checkbox

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;

        checkbox.setAttribute("aria-label", task.text);

        checkbox.addEventListener("change", () => {

            toggleTask(task.id);

        });


        // Create task text

        const span = document.createElement("span");

        span.textContent = task.text;

        span.classList.add("task-text");

        if (task.completed === true) {

            span.classList.add("completed");

        }


        // Create delete button

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";

        deleteButton.textContent = "Delete";

        deleteButton.classList.add("delete-btn");

        deleteButton.setAttribute(
            "aria-label",
            `Delete ${task.text}`
        );

        deleteButton.addEventListener("click", () => {

            deleteTask(task.id);

        });


        // Insert elements into the list item

        li.appendChild(checkbox);

        li.appendChild(span);

        li.appendChild(deleteButton);


        // Insert the list item into the task list

        taskList.appendChild(li);

    });

    updateStatistics();

}


// 9. Listen for filter changes

taskFilter.addEventListener("change", renderTasks);


// 10. Display tasks when the page loads

renderTasks();