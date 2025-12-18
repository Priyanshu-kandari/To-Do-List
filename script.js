const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('tasklist');
const progressText = document.getElementById('progress-text')
const progress = document.getElementById('progress')
const greeting = document.getElementById('greeting')

//time based greeting
const hour = new Date().getHours();
if (hour < 12) greeting.innerText = "Good Morning,"
else if(hour < 18) greeting.innerText = "Good Afternoon,"
else{greeting.innerText = "Good Evening,"}

//Load task
let Todos = JSON.parse(localStorage.getItem("Todos")) || [];
renderToDo();
updateProgress();

//event Listener
addBtn.addEventListener("click",addTask);
input.addEventListener("keypress", (e)=>{
    if(e.key==="Enter") addTask()
})

function addTask(){
    const Text = input.value.trim();
    if(!Text){
        alert("please enter some task");
        return
    }

    const Todo = {
        id: Date.now(),
        text: Text,
        completed: false
    }

    Todos.push(Todo);
    saveAndRender();
    input.value = ""
}

function renderToDo (){
    list.innerHTML = ""
    Todos.forEach(todo => {
        const li = document.createElement("li");
        li.className = `task-item ${todo.completed? 'completed': ""}`

        li.innerHTML = `<div class="check "></div>
                    <span class="task-text">${todo.text}</span>
                    <button class="delete-btn">
                        <i class="ri-delete-bin-line"></i>
                    </button>`;

        li.addEventListener("click",(e)=>{
            if(e.target.closest(".delete-btn")){
                deleteTask(todo.id);
                return;
            }
            else{
                ToggleComplete(todo.id);
            }
        });

        list.appendChild(li)

    });
}

function ToggleComplete(id){
    Todos = Todos.map(t=>{
        if(t.id === id){
            if(!t.completed) Triggerconfetti() ;
            return{ ...t, completed: !t.completed}
        }
        return t;
    });
    saveAndRender();
}

function deleteTask(id){
    Todos = Todos.filter(t=>
        t.id!=id
    );
    saveAndRender()
}

function saveAndRender(){
    localStorage.setItem("Todos",JSON.stringify(Todos))
    renderToDo();
    updateProgress();
}

function updateProgress(){
    const total = Todos.length;
    const completed = Todos.filter(t=>t.completed).length
    const percentage = total === 0 ?0:(completed/total);

    //circle math
    const circumference = 175;
    const offset = circumference - (percentage*circumference);

    progress.style.strokeDashoffset = offset;
    progressText.innerText = `${Math.round(percentage * 100)}%`
}

function Triggerconfetti(){
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        zIndex: 9999,
        colors: ['#6366f1', '#8b5cf6', '#ff00cc']
    });
}