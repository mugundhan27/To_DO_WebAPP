const taskList = document.getElementById("taskList");

function addTask() {
    const taskText = document.getElementById("taskInput").value;
    const taskDateTime = document.getElementById("taskDateTime").value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    const taskSpan = document.createElement("span");
    taskSpan.innerText = taskText;

    const dateSpan = document.createElement("div");
    dateSpan.className = "task-info";
    dateSpan.innerText = taskDateTime ? `Due: ${taskDateTime}` : "";

    const actions = document.createElement("div");
    actions.className = "actions";

    const completeBtn = document.createElement("button");
    completeBtn.innerText = "✔";
    completeBtn.onclick = () => taskSpan.classList.toggle("completed");

    const editBtn = document.createElement("button");
    editBtn.innerText = "✏";
    editBtn.onclick = () => {
        const newTask = prompt("Edit task", taskSpan.innerText);
        if (newTask) taskSpan.innerText = newTask;
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "🗑";
    deleteBtn.onclick = () => li.remove();

    actions.append(completeBtn, editBtn, deleteBtn);
    li.append(taskSpan, dateSpan, actions);
    taskList.appendChild(li);

    document.getElementById("taskInput").value = "";
    document.getElementById("taskDateTime").value = "";
}
