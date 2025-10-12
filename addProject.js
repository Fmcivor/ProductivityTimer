


function getProjects() {
    projects = JSON.parse(localStorage.getItem('timerProjects')) || [];

    // projects = [{
    //     name:"project1",
    //     tasks:[
    //         {
    //             name:"task1",
    //             completed:true
    //         }
    //     ]
    // }]

    displayAllProjects();
}


function displayAllProjects() {
    document.getElementById('projectsList').innerHTML = "";
    if (projects != null) {
        for (let i = 0; i < projects.length; i++) {
            let html = `<button class="projectBtn" id="${i}">${projects[i].name}</button>`;
            document.getElementById('projectsList').innerHTML += html;
        }

        for (let i = 0; i < projects.length; i++) {
            document.getElementById(i).addEventListener("click", function (e) {
                let index = e.target.id;
                displayProject(index);
            });

        }
    }
}



document.getElementById('addProjectBtn').addEventListener('click', function () {
    document.getElementById('addProjectPanel').style.display = 'flex';
    document.getElementById('projectPanel').style.display = 'none';
});


document.getElementById('saveProjectBtn').addEventListener("click", function (event) {
    event.preventDefault();
    let name = document.getElementById('projectNameInput').value;

    if (name != "") {
        let newProject = {
            name: name,
            tasks: [{
                name: "testTask2",
                completed: false
            }]
        };

        projects.push(newProject);
        localStorage.setItem("timerProjects", JSON.stringify(projects));
        displayAllProjects(projects.length - 1);

        document.getElementById('projectNameInput').value = "";
    }
});



function displayProject(index) {
    document.getElementById('addProjectPanel').style.display = 'none';
    document.getElementById('projectPanel').style.display = 'flex';

    document.getElementById('middleHeading').textContent = projects[index].name;

    document.getElementById('addTaskBtn').value = index;

    document.getElementById('taskList').innerHTML = "";
    for (let i = 0; i < projects[index].tasks.length; i++) {
        let checkBoxHtml = `<input class="taskCheckBox" id="${i}" type="checkbox">`;
        if (projects[index].tasks[i].completed) {
            checkBoxHtml = `<input class="taskCheckBox" id="${i}" checked type="checkbox">`;
        }
        let html = `<div class="task">
                        ${checkBoxHtml}
                        <p class="taskName">${projects[index].tasks[i].name}</p>
                        <button class="deleteTaskBtn" value="${i}">X</button>
                    </div>`
        document.getElementById('taskList').innerHTML += html;
    }

    let deleteButtons = document.querySelectorAll(".deleteTaskBtn");
    deleteButtons.forEach(element => {
        element.addEventListener('click', function (e) {
            e.preventDefault();
            let taskIndex = e.target.value;
            let projectIndex = document.getElementById('addTaskBtn').value;

            deleteTask(taskIndex, projectIndex);
        });
    });

    let checkBoxes = document.querySelectorAll(".taskCheckBox");
    checkBoxes.forEach(element => {
        element.addEventListener('click', function (e) {
            let taskIndex = e.target.id;
            let projectIndex = document.getElementById('addTaskBtn').value;

            completeTask(taskIndex, projectIndex);
        })
    });
}


document.getElementById('addTaskBtn').addEventListener('click', function (e) {
    e.preventDefault();
    let index = e.target.value;
    let taskName = document.getElementById('taskNameInput').value;

    if (taskName != "") {
        projects[index].tasks.push({ name: taskName, completed: false });
        localStorage.setItem('timerProjects', JSON.stringify(projects));
        displayProject(index);
    }
});




function deleteTask(taskIndex, projectIndex) {
    projects[projectIndex].tasks.splice(taskIndex, 1);

    displayProject(projectIndex);
}


function completeTask(taskIndex, projectIndex) {
    let tempTask = projects[projectIndex].tasks[taskIndex];
    let newStatus = !tempTask.completed;

    if (newStatus == true) {
        projects[projectIndex].tasks.splice(taskIndex, 1);
        tempTask.completed = newStatus;
        projects[projectIndex].tasks.push(tempTask);
    }
    else {
        projects[projectIndex].tasks.splice(taskIndex, 1);
        tempTask.completed = newStatus;
        projects[projectIndex].tasks.unshift(tempTask);
    }

    localStorage.setItem("timerProjects", JSON.stringify(projects));


    displayProject(projectIndex);
}







// timer
let timer = null;
let previousTime = null;
let totalTime = null;

document.getElementById('startTimerBtn').addEventListener('click', function (e) {
    
    if (timerActive == false) {
        timerActive = true;
        totalTime = previousTime
        if (previousTime == null) {
            totalTime = e.target.value * 60;
        }

        e.target.textContent = "Pause";
        

        timer = setInterval(() => {
            if (totalTime > 0) {
                totalTime -= 1;
                updateTimer(totalTime);

            }
            else {
                clearInterval(timer);

            }


        }, 1000);
    }
    else{
        previousTime = totalTime;
        clearInterval(timer);
        timerActive = false;
        e.target.textContent = "Start";
    }
    
});


function updateTimer(time) {

    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    let outputString = minutes.toString().padStart(2, "0") + ":" + seconds.toString().padStart(2, "0");

    document.getElementById('timer').textContent = outputString;
}


const timerOptionBtns = document.querySelectorAll(".optionBtn");

timerOptionBtns.forEach(element => {
    element.addEventListener('click', function (e) {
        timerOptionBtns.forEach(btn => {
            btn.classList.remove(`${btn.id}Selected`);
            document.getElementById('timer').classList.remove(`${btn.id}SelectedTimer`);
        });

        e.target.classList.add(`${e.target.id}Selected`);
        document.getElementById('startTimerBtn').value = e.target.value;
        let minutes = Math.floor(e.target.value * 60 / 60);
        let seconds = e.target.value * 60 % 60;



        let outputString = minutes.toString().padStart(2, "0") + ":" + seconds.toString().padStart(2, "0");
        document.getElementById('timer').textContent = outputString;
        document.getElementById('timer').classList.add(`${e.target.id}SelectedTimer`);
        restartTimer();

    });
});

document.getElementById('restartTimerBtn').addEventListener('click', function () {
    restartTimer();
})


function restartTimer(){
    let time = document.getElementById('startTimerBtn').value;
    let minutes = Math.floor(time * 60 / 60);
    let seconds = time * 60 % 60;

    let outputString = minutes.toString().padStart(2, "0") + ":" + seconds.toString().padStart(2, "0");
    document.getElementById('timer').textContent = outputString;
    document.getElementById('startTimerBtn').textContent = 'Start';
    timerActive = false;
    previousTime = null;
    clearInterval(timer);
}