
let projects = [];
let timerActive = false;


document.addEventListener('DOMContentLoaded',function(){
    getProjects();

    document.getElementById('work').classList.add('workSelected');
    document.getElementById('timer').classList.add('workSelectedTimer');
});
