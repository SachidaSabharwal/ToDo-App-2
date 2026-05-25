const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/* Display tasks on page load */
displayTasks();

/* Add task when Enter is pressed */

taskInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        e.preventDefault();

        let taskText = taskInput.value.trim();

        if(taskText === "") return;

        const task = {
            id: Date.now(),
            text: taskText,
            completed: false
        };

        tasks.push(task);

        saveTasks();

        displayTasks();

        taskInput.value = "";
    }
});

/* Save to localStorage */

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* Display Tasks */

function displayTasks(){

    taskList.innerHTML = "";

    tasks.forEach((task)=>{

        const li = document.createElement("li");
        li.classList.add("task");

        li.innerHTML = `
            <div style="display:flex; align-items:center; flex:1;">
                <input type="checkbox" ${task.completed ? "checked" : ""}>
                <span class="${task.completed ? "completed" : ""}">
                    ${task.text}
                </span>
            </div>

            <div class="btns">
                <button class="editBtn">✏️</button>
                <button class="deleteBtn">❌</button>
            </div>
        `;

        /* Checkbox */

        const checkbox = li.querySelector("input");

        checkbox.addEventListener("change", ()=>{

            task.completed = checkbox.checked;

            saveTasks();

            displayTasks();
        });

        /* Delete */

        const deleteBtn = li.querySelector(".deleteBtn");

        deleteBtn.addEventListener("click", ()=>{

            tasks = tasks.filter((t)=> t.id !== task.id);

            saveTasks();

            displayTasks();
        });

        /* Edit */

        const editBtn = li.querySelector(".editBtn");

        editBtn.addEventListener("click", ()=>{

            let updatedTask = prompt("Edit Task", task.text);

            if(updatedTask !== null && updatedTask.trim() !== ""){

                task.text = updatedTask;

                saveTasks();

                displayTasks();
            }
        });

        taskList.appendChild(li);
    });
}