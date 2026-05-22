const taskInput = document.getElementById("taskInput");
const subjectInput = document.getElementById("subjectInput");
const priorityInput = document.getElementById("priorityInput");
const notesInput = document.getElementById("notesInput");
const dateInput = document.getElementById("dateInput");

const addTaskBtn = document.getElementById("addTaskBtn");

const taskList = document.getElementById("taskList");

const searchInput = document.getElementById("searchInput");
const filterSubject = document.getElementById("filterSubject");
const filterPriority = document.getElementById("filterPriority");

const usernameInput = document.getElementById("usernameInput");
const loadUserBtn = document.getElementById("loadUserBtn");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

let currentUser = "";
let tasks = [];

/* LOAD USER */
loadUserBtn.addEventListener("click", () => {
    const name = usernameInput.value.trim();
    if(!name) return alert("Enter name");

    currentUser = name.toLowerCase();
    loadTasks();
    renderTasks();
});

/* ADD TASK */
addTaskBtn.addEventListener("click", () => {

    if(!currentUser) return alert("Load planner first");

    const task = {
        id:Date.now(),
        text:taskInput.value.trim(),
        subject:subjectInput.value,
        priority:priorityInput.value,
        notes:notesInput.value.trim(),
        dueDate:dateInput.value,
        completed:false
    };

    if(!task.text || !task.subject || !task.priority || !task.dueDate){
        return alert("Fill all required fields");
    }

    tasks.push(task);

    saveTasks();
    renderTasks();

    taskInput.value = "";
    subjectInput.value = "";
    priorityInput.value = "";
    notesInput.value = "";
    dateInput.value = "";
});

/* FILTERS */
searchInput.addEventListener("input", renderTasks);
filterSubject.addEventListener("change", renderTasks);
filterPriority.addEventListener("change", renderTasks);

/* RENDER */
function renderTasks(){

    taskList.innerHTML = "";

    let filtered = tasks.filter(t => {

        return t.text.toLowerCase().includes(searchInput.value.toLowerCase()) &&
        (filterSubject.value === "all" || t.subject === filterSubject.value) &&
        (filterPriority.value === "all" || t.priority === filterPriority.value);
    });

    filtered.forEach(task => {

        const div = document.createElement("div");
        div.className = "task";

        div.innerHTML = `
            <div class="task-left">

                <input type="checkbox" ${task.completed ? "checked":""}>

                <div class="task-info">

                    <h3>${task.text}</h3>

                    <p>${task.subject} • ${task.dueDate}</p>

                    ${task.notes ? `<div class="task-notes">${task.notes}</div>` : ""}

                    <div class="priority-badge priority-${task.priority}">
                        ${task.priority}
                    </div>

                </div>
            </div>

            <button class="delete-btn">Delete</button>
        `;

        const checkbox = div.querySelector("input");
        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        div.querySelector(".delete-btn").addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
        });

        taskList.appendChild(div);
    });

    updateStats();
}

/* STATS */
function updateStats(){
    totalTasks.textContent = tasks.length;
    completedTasks.textContent = tasks.filter(t => t.completed).length;
    pendingTasks.textContent = tasks.length - tasks.filter(t => t.completed).length;
}

/* STORAGE */
function saveTasks(){
    localStorage.setItem(`studyPlanner_${currentUser}`, JSON.stringify(tasks));
}

function loadTasks(){
    tasks = JSON.parse(localStorage.getItem(`studyPlanner_${currentUser}`)) || [];
}
