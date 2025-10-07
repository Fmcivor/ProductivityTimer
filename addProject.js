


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


function displayAllProjects(){
    document.getElementById('projectsList').innerHTML = "";
    if (projects !=null) {
        for (let i = 0; i < projects.length; i++) {
            let html =`<button class="projectBtn" id="${i}">${projects[i].name}</button>`;
            document.getElementById('projectsList').innerHTML+=html;
        }

        for (let i = 0; i < projects.length; i++) {
            document.getElementById(i).addEventListener("click",function (e) {
                let index = e.target.id;
                displayProject(index);
            });
            
        }
    }
}



document.getElementById('addProjectBtn').addEventListener('click',function(){
    document.getElementById('addProjectPanel').style.display = 'flex';
    document.getElementById('projectPanel').style.display = 'none';
});


document.getElementById('saveProjectBtn').addEventListener("click",function (event) {
    event.preventDefault();
   let name = document.getElementById('projectNameInput').value;

   if (name !="") {
    let newProject = {
        name:name,
        tasks:[{
            name:"testTask2",
            completed:false
        }]
    };

    projects.push(newProject);
    localStorage.setItem("timerProjects",JSON.stringify(projects));
    displayAllProjects(projects.length-1);

    document.getElementById('projectNameInput').value = "";
   }
});



function displayProject(index){
    document.getElementById('addProjectPanel').style.display = 'none';
    document.getElementById('projectPanel').style.display = 'flex';

    document.getElementById('middleHeading').textContent = projects[index].name;

    document.getElementById('addTaskBtn').value = index;

    document.getElementById('taskList').innerHTML = "";
    for (let i = 0; i < projects[index].tasks.length; i++) {
        let html = `<div class="task">
                        <input type="checkbox">
                        <p class="taskName">${projects[index].tasks[i].name}</p>
                        <button class="deleteTaskBtn" value="${i}">X</button>
                    </div>`
        document.getElementById('taskList').innerHTML += html;
    }

    let deleteButtons = document.querySelectorAll(".deleteTaskBtn");
    deleteButtons.forEach(element => {
        element.addEventListener('click',function(e){
            e.preventDefault();
            let taskIndex = e.target.value;
            let projectIndex = document.getElementById('addTaskBtn').value;

            deleteTask(taskIndex,projectIndex);
        });
    });
}


document.getElementById('addTaskBtn').addEventListener('click',function(e){
    e.preventDefault();
    let index = e.target.value;
    let taskName = document.getElementById('taskNameInput').value;

    if (taskName!="") {
        projects[index].tasks.push({name:taskName,completed:false});
        localStorage.setItem('timerProjects',JSON.stringify(projects));
        displayProject(index);
    }
});


document.querySelectorAll('.deleteTaskBtn').addEventListener('click',function(e){
    
});

function deleteTask(taskIndex,projectIndex){
    projects[projectIndex].tasks.splice(taskIndex,1);

    displayProject(projectIndex);
}

