let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let chart;

// Add Task
function addTask() {
    const taskInput = document.getElementById("taskInput");
    const statusInput = document.getElementById("statusInput");

    if (!taskInput.value) return;

    tasks.push({
        name: taskInput.value,
        status: statusInput.value
    });

    taskInput.value = "";

    saveTasks();
    renderTasks();
    updateAnalytics();
}

// Delete Task
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
    updateAnalytics();
}

// Save to Storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render Task List
function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${task.name} (${task.status})
            <button class="delete-btn" onclick="deleteTask(${index})">X</button>
        `;
        taskList.appendChild(li);
    });
}

// Analytics
function updateAnalytics() {
    const pending = tasks.filter(t => t.status === "Pending").length;
    const progress = tasks.filter(t => t.status === "In Progress").length;
    const completed = tasks.filter(t => t.status === "Completed").length;

    document.getElementById("stats").innerHTML = `
        <p>Pending: ${pending}</p>
        <p>In Progress: ${progress}</p>
        <p>Completed: ${completed}</p>
    `;

    const data = [pending, progress, completed];

    if (chart) chart.destroy();

    chart = new Chart(document.getElementById("taskChart"), {
        type: "doughnut",
        data: {
            labels: ["Pending", "In Progress", "Completed"],
            datasets: [{
                data: data,
                backgroundColor: ["orange", "blue", "green"]
            }]
        }
    });
}

// Initial Load
renderTasks();
updateAnalytics();
