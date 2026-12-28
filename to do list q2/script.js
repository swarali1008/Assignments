
let tasks = [
    { text: "Learn HTML", completed: true },
    { text: "Practice CSS", completed: true },
    { text: "Build JavaScript Projects", completed: false },
    { text: "Revise DOM Manipulation", completed: false }
];

function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        let li = document.createElement("li");

        li.className = "task";

        if (task.completed) {
            li.classList.add("done");
        }

        li.innerHTML = `
            <div class="task-left">
                <input type="checkbox"
                    ${task.completed ? "checked" : ""}
                    onchange="toggleTask(${index})">

                <span class="task-text">${task.text}</span>
            </div>

            <button class="delete-btn"
                onclick="deleteTask(${index})">🗑</button>
        `;

        taskList.appendChild(li);

    });

    updateCount();
}

function addTask() {

    let input = document.getElementById("taskInput");

    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    input.value = "";

    displayTasks();
}

function toggleTask(index) {

    tasks[index].completed = !tasks[index].completed;

    displayTasks();
}

function deleteTask(index) {

    tasks.splice(index, 1);

    displayTasks();
}

function updateCount() {

    document.getElementById("totalCount").innerText =
        tasks.length;

    let completedTasks = tasks.filter(
        task => task.completed
    ).length;

    document.getElementById("completedCount").innerText =
        completedTasks;
}

document.getElementById("taskInput").addEventListener(
    "keypress", function(event) {

        if (event.key === "Enter") {
            addTask();
        }
    }
);

displayTasks();
