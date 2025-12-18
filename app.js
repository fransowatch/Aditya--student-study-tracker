let currentTask="";
let seconds=0;
let timer=null;

add=()=>{
  currentTask=document.getElementById("input").value;
  if (currentTask===""){
    alert("Please enter a task name");
    return;
  }
  document.getElementById("hidden").style.display="block";
}

cross=()=>{
  document.getElementById("hidden").style.display="none";
  document.getElementById("input").value="";
}

createTask=(type)=>{
  const taskDiv=document.createElement("div");
  taskDiv.className="list";

  const checkbox=document.createElement("input");
  checkbox.type="checkbox";

  const text=document.createElement("span");
  text.className="task-text";
  text.innerText=type+": "+currentTask;

  const editBtn=document.createElement("button");
  editBtn.innerText="Edit";
  editBtn.onclick=()=>{
    const updated=prompt("Edit task",text.innerText);
    if(updated) text.innerText=updated;
  }

  const deleteBtn=document.createElement("button");
  deleteBtn.innerText="Delete";
  deleteBtn.onclick=()=>{
    taskDiv.remove();
  }

  checkbox.onchange=()=>{
    if(checkbox.checked){
      text.classList.add("completed");
      const copy=document.createElement("div");
      copy.innerText=text.innerText;
      document.getElementById("completed").appendChild(copy);
    }else{
      text.classList.remove("completed");
    }
  }

  taskDiv.appendChild(checkbox);
  taskDiv.appendChild(text);
  taskDiv.appendChild(editBtn);
  taskDiv.appendChild(deleteBtn);

  document.getElementById("lists").appendChild(taskDiv);

  document.getElementById("hidden").style.display="none";
  document.getElementById("input").value="";
}

/* timer logic */
openTimer=()=>{
  document.getElementById("timer").style.display="block";
}

closeTimer=()=>{
  document.getElementById("timer").style.display="none";
}

startTimer=()=>{
  if(timer) return;
  timer=setInterval(()=>{
    seconds++;
    const min=Math.floor(seconds/60);
    const sec=seconds%60;
    document.getElementById("display").innerText=
      String(min).padStart(2,"0")+":"+String(sec).padStart(2,"0");
  },1000);
}

stopTimer=()=>{
  clearInterval(timer);
  timer=null;

  if(seconds>0){
    const entry=document.createElement("div");
    entry.innerText="Study Time: "+document.getElementById("display").innerText;
    document.getElementById("study-hours").appendChild(entry);
  }

  seconds=0;
  document.getElementById("display").innerText="00:00";
}

/* navbar scroll logic */
goHome=()=>{
  scrollToSection("welcome-screen");
}

goTasks=()=>{
  scrollToSection("tasks-pane");
}

goAchievements=()=>{
  scrollToSection("achievements");
}

scrollToSection=(id)=>{
  const el=document.getElementById(id);
  el.scrollIntoView({behavior:"smooth"});
  el.classList.add("highlight");
  setTimeout(()=>el.classList.remove("highlight"),1200);
}
