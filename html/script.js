function addTask(){

    let text = document.getElementById("task").value
    let date = document.getElementById("date").value
    if(text ==="") return

    let li = document.createElement("li")
    li.draggable = true

    li.addEventListener("dragstart",function(){
    li.classList.add("dragging")
    })

    li.addEventListener("dragend",function(){
    li.classList.remove("dragging")
    saveTasks()
    })


    let checkbox = document.createElement("input")
    checkbox.type = "checkbox"

    let span = document.createElement("span")
    span.textContent = text

    let dateSpan = document.createElement("span")
    dateSpan.textContent = date

    let deleteBtn = document.createElement("button")
    deleteBtn.textContent = "削除"

    checkbox.onchange = function(){
    
    if(checkbox.checked){
    li.classList.add("completed")
    }else{
    li.classList.remove("completed")
    }

     saveTasks()

    }


    deleteBtn.onclick = function(){
     li.remove()
     saveTasks()   
    }
    
    li.appendChild(checkbox)
    li.appendChild(span)
    li.appendChild(dateSpan)
    li.appendChild(deleteBtn)
    

    document.getElementById("list").appendChild(li)

    document.getElementById("task").value = ""

    saveTasks()
    updateCounter()
    
}

document.getElementById("task").addEventListener("keydown",function(event){

if(event.key === "Enter"){
addTask()
}   

})


function saveTasks(){

let tasks = []

document.querySelectorAll("#list li").forEach(li=>{

let text = li.querySelector("span").textContent
let date = li.querySelectorAll("span")[1].textContent
let completed = li.querySelector("input").checked

tasks.push({
text:text,
date:date,
completed:completed
})

})

localStorage.setItem("tasks",JSON.stringify(tasks))

}


function loadTasks(){

let saved = localStorage.getItem("tasks")

if(!saved) return

let tasks = JSON.parse(saved)

tasks.forEach(task=>{

let li = document.createElement("li")
li.draggable = true

li.addEventListener("dragstart",function(){
li.classList.add("dragging")
})

li.addEventListener("dragend",function(){
li.classList.remove("dragging")
saveTasks()
})

let checkbox = document.createElement("input")
checkbox.type = "checkbox"
checkbox.checked = task.completed
if(task.completed){
li.classList.add("completed")
}

let span = document.createElement("span")
span.textContent = task.text

let dateSpan = document.createElement("span")
dateSpan.textContent = task.date
 
let deleteBtn = document.createElement("button")
deleteBtn.textContent = "削除"

checkbox.onchange = function(){

if(checkbox.checked){
li.classList.add("completed")
}else{
li.classList.remove("completed")
}

saveTasks()
updateCounter()

}

deleteBtn.onclick = function(){
li.remove()
saveTasks()
updateCounter()
}

li.appendChild(checkbox)
li.appendChild(span)
li.appendChild(dateSpan)
li.appendChild(deleteBtn)

document.getElementById("list").appendChild(li)

})

}

loadTasks()

function updateCounter(){

let  total = document.querySelectorAll("#list  li").length

document.getElementById("counter").textContent = 
"タスク数" + total


}


updateCounter()

const list = document.getElementById("list")

list.addEventListener("dragover",function(e){

e.preventDefault()

const dragging = document.querySelector(".dragging")

const afterElement = getDragAfterElement(list,e.clientY)

if(afterElement == null){
list.appendChild(dragging)
}else{
list.insertBefore(dragging,afterElement)
}
})


function getDragAfterElement(container, y){

const elements = [...container.querySelectorAll("li:not(.dragging)")]

return elements.reduce((closest,child)=>{

const box = child.getBoundingClientRect()

const offset = y - box.top - box.height/2

if(offset < 0 && offset > closest.offset){
return {offset:offset, element:child}
}else {
return closest
}
},{offset:Number.NEGATIVE_INFINITY}).element

}