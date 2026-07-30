
const list = document.getElementById("todo")
const addButton = document.getElementById("addbutton");

const form = document.createElement("div");
form.className = "form-ctr";
/* name and time */

const listFormCtr =  document.createElement("form");
listFormCtr.id = "listform";
form.className = "form";

const listForm = document.createElement("div");
listForm.className = "list-form";

const nameInput = document.createElement("input");
nameInput.placeholder = "Enter Name";
nameInput.required = true;
nameInput.className = "input name";


const timeInput = document.createElement("input");
timeInput.placeholder = "Enter Time";
timeInput.required = true;
timeInput.className = "input time";

/* buttons */

const listButtons = document.createElement("div");
listButtons.className = "buttons-ctr"

const saveButton = document.createElement("button");
saveButton.textContent = "Save";
saveButton.type = "submit";
saveButton.setAttribute("form", "listform");
saveButton.className = "buttons save";

const cancelButton = document.createElement("button");
cancelButton.textContent = "Cancel";
cancelButton.type = "button";
cancelButton.className = "buttons cancel";

/* priority */

const priority = document.createElement("div");
priority.className = "priority";

function createPriority(value, checked = false) {
    const label = document.createElement("label");
    label.textContent = value;
    label.className = "priority-label";

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "priority";
    input.value = value;
    input.id = `priority-${value.toLowerCase()}`;
    input.checked = checked;

    return {input, label};
    
}

const low = createPriority("Low", true); 
const medium = createPriority("Medium");
const high = createPriority("High");


priority.required = true;
priority.checked = true;
/* append */

priority.append(low.input, low.label, medium.input, medium.label, high.input, high.label);
listForm.append(nameInput, timeInput);
listButtons.append(saveButton, cancelButton);
listFormCtr.append(listForm, priority);
form.append(listFormCtr, listButtons);

/* Source */

let task = [];

task = JSON.parse(localStorage.getItem("stored")) || []; 

/* card */

addButton.addEventListener("click", () => {
    console.log("Button Clicked!");
    console.log(isEditFormOpen)

    if (task.length >= 3) return;

    list.insertBefore(form, add);

    nameInput.focus();
});

listFormCtr.addEventListener("submit", (egg) => {
    egg.preventDefault();

    task.push({
        name: nameInput.value,
        time: timeInput.value,
        priority: document.querySelector('input[name="priority"]:checked').value,
    });

    nameInput.value = ""
    timeInput.value = ""
    form.remove();

    let card = renderTask(task[task.length-1]);
    list.insertBefore(card, add);
    localStorage.setItem("stored", JSON.stringify(task));
});


cancelButton.addEventListener("click", () => {

        if(!isEditFormOpen) {form.remove();} 
    });

/* Render Task */ 


let isEditFormOpen = false;
let originalTaskCard = null;

function renderTask(taskItem) {

const taskCardCtr = document.createElement("div");
taskCardCtr.className = "task-card";

const taskCardCheckbox = document.createElement("input");
taskCardCheckbox.className = "task-info";
taskCardCheckbox.type = "checkbox";

const taskDetails = document.createElement("div");
taskDetails.className = "task-details";

const taskCardName = document.createElement("h2");
taskCardName.className = "task-name";
taskCardName.textContent = taskItem.name;

const taskCardMeta = document.createElement("div");
taskCardMeta.className = "task-meta";

const taskCardTime = document.createElement("div");
taskCardTime.className = "task-time";


const img = document.createElement("img");
img.src = "src/Clock.png"
img.className = "clock-img";

const Time = document.createElement("h3");
Time.className = "time-details";
Time.textContent = taskItem.time;

const prio = document.createElement("h4");
prio.className = "prio-details";
prio.textContent = taskItem.priority.toUpperCase();

if (taskItem.priority === "low") {
    prio.style.backgroundColor = "#2563EB";

} else if (taskItem.priority === "medium") {
    prio.style.backgroundColor = "#D97706";
} else {
    prio.style.backgroundColor = "#FF0000";
}

const cardButton = document.createElement("div");
cardButton.className = "card-button";

const deleteButton = document.createElement("button"); 
deleteButton.className = "del-btn";

const deleteImg = document.createElement("img");
deleteImg.src = "src/bin.png"
deleteImg.className = "del-img";

const editButton = document.createElement("button"); 
editButton.className = "edit-btn";

const editImg = document.createElement("img");
editImg.src = "src/edit.png"
editImg.className = "edit-img";


taskCardTime.append(img, Time);
taskCardMeta.append(taskCardTime, prio);
deleteButton.appendChild(deleteImg);
editButton.appendChild(editImg);
taskDetails.append(taskCardName, taskCardMeta);
cardButton.append(editButton, deleteButton);
taskCardCtr.append(taskCardCheckbox, taskDetails, cardButton);

    /* EDIT */

    editButton.addEventListener("click", () => {

    if(isEditFormOpen) return;

    isEditFormOpen = true;
    console.log(isEditFormOpen)
    originalTaskCard = taskCardCtr;

    taskCardCtr.replaceWith(form);

    const index = task.indexOf(taskItem);
    
    const name = document.querySelector(".name");
    name.value = taskItem.name;
    const time = document.querySelector(".time");
    time.value = taskItem.time;
    
    checkPriority(taskItem.priority);

    /* Save Edit */

    saveButton.className = "buttons1 save1";
    saveButton.type = "button";
    saveButton.removeAttribute("form");

        saveButton.onclick = () => {
            console.log(`success`)
            

            isEditFormOpen = false;

            saveButton.className = "buttons save";
            
            saveButton.setAttribute("form", "listform")

            cancelButton.className = "buttons cancel";
        }



    /* Cancel Edit */

        cancelButton.addEventListener("click", () => {

            if(isEditFormOpen && originalTaskCard) {
                form.replaceWith(originalTaskCard);
                isEditFormOpen = false;
            } else {
                console.log(isEditFormOpen)
                isEditFormOpen = false;
            }
        });
    });

    /* Delete */

    deleteButton.addEventListener("click", () => {
    const index = task.indexOf(taskItem);


    if (index !== -1) {
        task.splice(index, 1);
    }

    localStorage.setItem("stored", JSON.stringify(task));
    taskCardCtr.remove();
 
    });

return taskCardCtr;

/* Priority Edit */

function checkPriority(priority) {
    if(priority === low) {
        const low = document.getElementById("priority-low");
        low.checked = true;
        } else if (priority === medium) {
        const medium = document.getElementById("priority-medium");
        medium.checked = true;
        } else if (priority === high) {
        const high = document.getElementById("priority=high");
        high.checked = true;
        }
    }   
}

/* Render Tasks on load */




task.forEach(element => {
    let card = renderTask(element);

    list.insertBefore(card, add);
});

function removeCard () {

}


console.log(task)

