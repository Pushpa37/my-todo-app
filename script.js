const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priorityInput");
const filterInput = document.getElementById("filterInput");
const sortInput = document.getElementById("sortInput");

const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const taskCount = document.getElementById("taskCount");
const completedCount = document.getElementById("completedCount");
const pendingCount = document.getElementById("pendingCount");

const completionPercentage = document.getElementById("completionPercentage");
const progressFill = document.getElementById("progressFill");

const clearBtn = document.getElementById("clearBtn");

// LOAD SAVED TASKS
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// GIVE OLD TASKS MEDIUM PRIORITY
tasks.forEach(function(task) {

    if (!task.priority) {
        task.priority = "Medium";
    }

});

saveTasks();

// SAVE TASKS
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// DISPLAY TASKS
function displayTasks() {

    taskList.innerHTML = "";

    // FILTER TASKS
    let filteredTasks = tasks.filter(function(task) {

        if (filterInput.value === "Completed") {
            return task.completed;
        }

        if (filterInput.value === "Pending") {
            return !task.completed;
        }

        if (filterInput.value === "High") {
            return task.priority === "High";
        }

        return true;

    });

    // SORT TASKS
    const priorityOrder = {
        High: 3,
        Medium: 2,
        Low: 1
    };

    if (sortInput.value === "HighToLow") {

        filteredTasks.sort(function(a, b) {
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        });

    } else if (sortInput.value === "LowToHigh") {

        filteredTasks.sort(function(a, b) {
            return priorityOrder[a.priority] - priorityOrder[b.priority];
        });

    }

    // DISPLAY FILTERED AND SORTED TASKS
    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");

        const taskDetails = document.createElement("div");
        taskDetails.className = "task-details";

        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        if (task.completed) {
            taskText.style.textDecoration = "line-through";
            taskText.style.color = "gray";
        }

        taskDetails.appendChild(taskText);

        // TASK PRIORITY
        const priorityLabel = document.createElement("span");
        priorityLabel.className = "priority";
        priorityLabel.textContent = task.priority;

        if (task.priority === "High") {
            priorityLabel.classList.add("priority-high");
        } else if (task.priority === "Medium") {
            priorityLabel.classList.add("priority-medium");
        } else {
            priorityLabel.classList.add("priority-low");
        }

        taskDetails.appendChild(priorityLabel);

        // TASK DATE AND TIME
        const taskDate = document.createElement("small");
        taskDate.className = "task-date";

        if (task.createdAt) {

            const date = new Date(task.createdAt);

            taskDate.textContent = "Added: " + date.toLocaleString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            });

        } else {

            taskDate.textContent = "Previously added";

        }

        taskDetails.appendChild(taskDate);
        li.appendChild(taskDetails);

        // MARK COMPLETED OR INCOMPLETE
        li.addEventListener("click", function() {

            const originalIndex = tasks.indexOf(task);

            tasks[originalIndex].completed =
                !tasks[originalIndex].completed;

            saveTasks();
            displayTasks();

        });

        // DELETE BUTTON
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function(event) {

            event.stopPropagation();

            const originalIndex = tasks.indexOf(task);

            tasks.splice(originalIndex, 1);

            saveTasks();
            displayTasks();

        });

        li.appendChild(deleteBtn);
        taskList.appendChild(li);

    });

    // UPDATE COUNTERS
    taskCount.textContent = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = tasks.length - completed;

    completedCount.textContent = completed;
    pendingCount.textContent = pending;

    // CALCULATE COMPLETION PERCENTAGE
    const percentage = tasks.length === 0
        ? 0
        : Math.round((completed / tasks.length) * 100);

    completionPercentage.textContent = percentage + "%";

    // UPDATE PROGRESS BAR
    progressFill.style.width = percentage + "%";

}

// FILTER CHANGE
filterInput.addEventListener("change", function() {
    displayTasks();
});

// SORT CHANGE
sortInput.addEventListener("change", function() {
    displayTasks();
});

// ADD TASK
addBtn.addEventListener("click", function() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: text,
        completed: false,
        createdAt: new Date().toISOString(),
        priority: priorityInput.value
    });

    taskInput.value = "";
    priorityInput.value = "Medium";

    saveTasks();
    displayTasks();

});

// CLEAR ALL
clearBtn.addEventListener("click", function() {

    if (confirm("Are you sure you want to delete all tasks?")) {

        tasks = [];

        saveTasks();
        displayTasks();

    }

});

// SHOW SAVED TASKS WHEN PAGE OPENS
displayTasks();