const taskInput = document.getElementById("taskInput");
const subjectInput = document.getElementById("subjectInput");
const priorityInput = document.getElementById("priorityInput");
const dateInput = document.getElementById("dateInput");

const addTaskBtn = document.getElementById("addTaskBtn");

const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const searchInput = document.getElementById("searchInput");
const filterSubject = document.getElementById("filterSubject");
const filterPriority = document.getElementById("filterPriority");

const usernameInput = document.getElementById("usernameInput");
const loadUserBtn = document.getElementById("loadUserBtn");

let currentUser = "";
let tasks = [];

/* LOAD USER */

loadUserBtn.addEventListener("click", () => {

    const username = usernameInput.value.trim();

    if(username === ""){
        alert("Enter your name");
        return;
    }

    currentUser = username.toLowerCase();

    loadTasks();

    renderTasks();
});

/* ADD TASK */

addTaskBtn.addEventListener("click", () => {

    if(currentUser === ""){
        alert("Load your planner first");
        return;
    }

    const taskText = taskInput.value.trim();
    const subject = subjectInput.value;
    const priority = priorityInput.value;
    const dueDate = dateInput.value;

    if(
        taskText === "" ||
        subject === "" ||
        priority === "" ||
        dueDate === ""
    ){
        alert("Fill in all fields");
        return;
    }

    const task = {

        id:Date.now(),

        text:taskText,

        subject,

        priority,

        dueDate,

        completed:false
    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskInput.value = "";
    subjectInput.value = "";
    priorityInput.value = "";
    dateInput.value = "";
});

/* SEARCH */

searchInput.addEventListener("input", renderTasks);

filterSubject.addEventListener("change", renderTasks);

filterPriority.addEventListener("change", renderTasks);

/* RENDER */

function renderTasks(){

    taskList.innerHTML = "";

    let filteredTasks = [...tasks];

    const searchValue = searchInput.value.toLowerCase();

    filteredTasks = filteredTasks.filter(task => {

        const matchesSearch =
            task.text.toLowerCase().includes(searchValue);

        const matchesSubject =
            filterSubject.value === "all" ||
            task.subject === filterSubject.value;

        const matchesPriority =
            filterPriority.value === "all" ||
            task.priority === filterPriority.value;

        return matchesSearch &&
               matchesSubject &&
               matchesPriority;
    });

    filteredTasks.forEach(task => {

        const taskDiv = document.createElement("div");

        taskDiv.classList.add("task");

        if(task.completed){
            taskDiv.classList.add("completed");
        }

        taskDiv.innerHTML = `

        <div class="task-left">

            <input
                type="checkbox"
                ${task.completed ? "checked" : ""}
            >

            <div class="task-info">

                <h3>${task.text}</h3>

                <p>
                    ${task.subject}
                    •
                    Due: ${task.dueDate}
                </p>

                <div class="priority-badge priority-${task.priority}">
                    ${task.priority} Priority
                </div>

            </div>

        </div>

        <button class="delete-btn">
            Delete
        </button>
        `;

        const checkbox = taskDiv.querySelector("input");

        checkbox.addEventListener("change", () => {

            task.completed = checkbox.checked;

            saveTasks();

            renderTasks();
        });

        const deleteBtn =
            taskDiv.querySelector(".delete-btn");

        deleteBtn.addEventListener("click", () => {

            tasks = tasks.filter(t => t.id !== task.id);

            saveTasks();

            renderTasks();
        });

        taskList.appendChild(taskDiv);
    });

    updateStats();
}

/* STATS */

function updateStats(){

    totalTasks.textContent = tasks.length;

    const completed =
        tasks.filter(task => task.completed).length;

    completedTasks.textContent = completed;

    pendingTasks.textContent =
        tasks.length - completed;
}

/* STORAGE */

function saveTasks(){

    localStorage.setItem(

        `studyPlanner_${currentUser}`,

        JSON.stringify(tasks)
    );
}

function loadTasks(){

    tasks = JSON.parse(

        localStorage.getItem(
            `studyPlanner_${currentUser}`
        )

    ) || [];
}
