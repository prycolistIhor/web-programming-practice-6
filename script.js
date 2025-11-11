const taskInput = document.getElementById("taskInput");
const taskList = document.querySelector("ul");

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText == "") {
        alert("Please enter a task!");
        return;
    }

    const taskItem = document.createElement("li");

    const taskTextElement = document.createElement("span");
    taskTextElement.classList.add("task-text");
    taskTextElement.textContent = taskText;

    const completeBtn = document.createElement("button");
    completeBtn.classList.add("complete-btn");
    completeBtn.textContent = "+";

    const removeBtn = document.createElement("button");
    removeBtn.classList.add("remove-btn");
    removeBtn.textContent = "X";

    taskItem.appendChild(completeBtn);
    taskItem.appendChild(taskTextElement);
    taskItem.appendChild(removeBtn);

    completeBtn.addEventListener("click", () => {
        taskTextElement.classList.toggle("completed");
    });

    removeBtn.addEventListener("click", () => {
        taskList.removeChild(taskItem);
    });

    taskList.appendChild(taskItem);

    taskInput.value = "";
}
