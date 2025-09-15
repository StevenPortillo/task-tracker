// script.js
// Section 1: TODOs

// TODO: Register submissions from the user on the form.

// TODO: Determine the value of the data submitted and add it to a JavaScript array calle

// TODO: Call the render function to update the table with the new tasks.

// script.js
// Section 2: App State Variables
let tasks = [];

const taskForm = document.getElementById("taskForm")
const taskTable = document.getElementById("taskTable")
//const taskDescription = document.getElementById("taskDescription")
//const taskDeadline = document.getElementById("taskDeadline")
console.log("taskForm")
console.log("taskTable") 

function handleSubmission(event){
 event.preventDefault();
 // TODO: Get form input values
 const taskName = document.getElementById('taskName').value
 const taskDescription = document.getElementById('taskDescription').value
 const taskDeadline = document.getElementById('taskDeadline').value
// TODO: Validate input fields
if(taskName == "" || taskDeadline == "" ){
    alert('Task name and deadline are required!')
}

// TODO: Update the tasks array
tasks.push({nmae: taskName, description: taskDescription, deadline: taskDeadline})

render();
}

function render() {
  // TODO: Use array methods to create a new table row of data for each item in the array 

  taskTable.innerHTML = tasks.map(task => `
  <tr>
    <td>${task.name}</td>
    <td>${task.description}</td>
    <td>${task.deadline}</td>
    <td><button onclick="markTaskComplete(this)">Complete</button></td>
    <td><button onclick="removeTask(this)">Remove</button></td>
  </tr>
`).join('');
   
}

function init(){
    taskTable.innerHTML= ''; // clears table 
    task = []; //  resets array
    render(); // calls the rendering function
}

//Event listener for form submission
taskForm.addEventListener('submit', handleSubmission);

// call init function to set up the initial state of the app
init();




