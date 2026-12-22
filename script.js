// Student information
let studentName = "Arun";
let registerNumber = "123456";

// College information
const collegeName = "SASTRA";

// Queue information
let currentTokenNumber = 1;
let serviceName = "Library";

// Display information
console.log("Welcome to CampusQueue");

console.log("Student Name:", studentName);
console.log("Register Number:", registerNumber);
console.log("College:", collegeName);

console.log("Current Token:", currentTokenNumber);
console.log("Selected Service:", serviceName);

// Change variable values
studentName = "Kumar";
currentTokenNumber = 2;

console.log("Updated Student Name:", studentName);
console.log("Updated Token Number:", currentTokenNumber);

// JavaScript data types

let name = "Arun";
let age = 20;
let isStudent = true;
let department;

console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof department);

// Creating a function

function displayMessage() {
    console.log("Your queue journey starts here!");
}

// Calling the function
displayMessage();

// JavaScript Arrays

let waitingStudents = ["Arun", "Kumar", "Priya", "Rahul"];

console.log("Waiting Students:");
console.log(waitingStudents);

// Display individual students
console.log("First Student:", waitingStudents[0]);
console.log("Second Student:", waitingStudents[1]);

// Add a new student
waitingStudents.push("Divya");

console.log("Updated Waiting List:");
console.log(waitingStudents);

// Number of students
console.log("Total Students:", waitingStudents.length);

// Student Object

let student = {
    name: "Arun",
    registerNumber: "123456",
    department: "CSE",
    service: "Library",
    tokenNumber: 101
};

// Display student details
console.log("Student Details");

console.log("Name:", student.name);
console.log("Register Number:", student.registerNumber);
console.log("Department:", student.department);
console.log("Service:", student.service);
console.log("Token Number:", student.tokenNumber);


// CampusQueue - Multiple Student Records

let students = [
    {
        name: "Arun",
        tokenNumber: 101,
        service: "Library"
    },

    {
        name: "Kumar",
        tokenNumber: 102,
        service: "Office"
    },

    {
        name: "Priya",
        tokenNumber: 103,
        service: "Accounts"
    }
];

// Display all student records
console.log("CampusQueue Student Records");

console.log(students);

// Display individual student information
console.log(students[0].name);
console.log(students[1].service);
console.log(students[2].tokenNumber);

//Token Generation and FIFO Queue Management

//select HTML elements

const tokenForm = document.getElementById("tokenForm");

const studentNameInput = document.getElementById("studentName");

const registerNumberInput = document.getElementById("registerNumber");

const departmentInput = document.getElementById("department");

const serviceInput = document.getElementById("service");

const reasonInput = document.getElementById("reason");

const tokenResult = document.getElementById("tokenResult");

const currentToken = document.getElementById("currentToken");

const waitingCount = document.getElementById("waitingCount");

const queueList = document.getElementById("queueList");

const allTokenList = document.getElementById("allTokenList");

const callNextButton = document.getElementById("callNextButton");

const completeButton = document.getElementById("completeButton");

const queueMessage = document.getElementById("queueMessage");


// Queue information

let nextTokenNumber = 101;

let waitingQueue = [];

let allTokens = [];

let currentlyServing = null;


// Update the queue dashboard

function updateQueueDisplay() {

    // Clear previous lists

    queueList.innerHTML = "";

    allTokenList.innerHTML = "";


    // Display waiting students

    waitingQueue.forEach(function(student, index) {

        const listItem = document.createElement("li");

        listItem.textContent =
            student.token + " - " +
            student.name +
            " (Position: " + (index + 1) + ")";

        queueList.appendChild(listItem);

    });


    // Display waiting count

    waitingCount.textContent =
        "Total Waiting: " + waitingQueue.length;


    // Display currently serving student

    if (currentlyServing === null) {

        currentToken.textContent =
            "No token is being served";

    } else {

        currentToken.textContent =
            currentlyServing.token + " - " +
            currentlyServing.name;

    }

    // Token Status and Queue Tracking

    // Display all token statuses

    allTokens.forEach(function(student) {

        const listItem = document.createElement("li");

        const statusText = document.createElement("span");

        statusText.textContent = student.status;

        if (student.status === "Waiting") {

            statusText.className = "status-waiting";

        } else if (student.status === "Serving") {

            statusText.className = "status-serving";

        } else {

            statusText.className = "status-completed";

        }

        listItem.textContent =
            student.token + " - " + student.name + " | ";

        listItem.appendChild(statusText);

        allTokenList.appendChild(listItem);

    });

}


// Generate a new token

tokenForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {

        name: studentNameInput.value,

        registerNumber: registerNumberInput.value,

        department: departmentInput.value,

        service: serviceInput.value,

        reason: reasonInput.value,

        token: "CQ" + nextTokenNumber,

        status: "Waiting"

    };


    // Add student to waiting queue

    waitingQueue.push(student);

    allTokens.push(student);


    // Display token information

    tokenResult.textContent =
        "TOKEN GENERATED SUCCESSFULLY!\n\n" +
        "Token Number: " + student.token + "\n" +
        "Student Name: " + student.name + "\n" +
        "Service: " + student.service + "\n" +
        "Status: Waiting";


    nextTokenNumber++;


    // Update dashboard

updateQueueDisplay();

queueMessage.textContent =
    student.token + " added to the waiting queue.";

// Save queue information
saveQueueData();

tokenForm.reset();

});


// Call the next student

callNextButton.addEventListener("click", function() {

    if (currentlyServing !== null) {

        queueMessage.textContent =
            "Please complete the current student first.";

        return;

    }


    if (waitingQueue.length === 0) {

        queueMessage.textContent =
            "No students are waiting.";

        return;

    }


    // Remove first student from waiting queue

    currentlyServing = waitingQueue.shift();


    // Update student status

currentlyServing.status = "Serving";

// Update the same student's status in allTokens
let servingStudent = allTokens.find(function(student) {
    return student.token === currentlyServing.token;
});

if (servingStudent) {
    servingStudent.status = "Serving";
}

queueMessage.textContent =
    currentlyServing.token + " is now being served.";

// Update dashboard
updateQueueDisplay();

// Save queue information
saveQueueData();

});


// Complete the current student

completeButton.addEventListener("click", function() {

    if (currentlyServing === null) {

        queueMessage.textContent =
            "There is no student currently being served.";

        return;

    }

    // Update status

currentlyServing.status = "Completed";

// Update the same student's status in allTokens
let completedStudent = allTokens.find(function(student) {
    return student.token === currentlyServing.token;
});

if (completedStudent) {
    completedStudent.status = "Completed";
}

queueMessage.textContent =
    currentlyServing.token + " has been completed.";

currentlyServing = null;

// Update dashboard
updateQueueDisplay();

// Save queue information
saveQueueData();

});

// Save queue information
function saveQueueData() {
    localStorage.setItem("waitingQueue", JSON.stringify(waitingQueue));
    localStorage.setItem("allTokens", JSON.stringify(allTokens));
    localStorage.setItem("currentlyServing", JSON.stringify(currentlyServing));
    localStorage.setItem("nextTokenNumber", nextTokenNumber);
}

// Load saved queue information
function loadQueueData() {
    waitingQueue = JSON.parse(localStorage.getItem("waitingQueue")) || [];
    allTokens = JSON.parse(localStorage.getItem("allTokens")) || [];
    currentlyServing = JSON.parse(localStorage.getItem("currentlyServing")) || null;

    nextTokenNumber = Number(localStorage.getItem("nextTokenNumber")) || 101;

    updateQueueDisplay();
}

// Load saved data when the page opens
loadQueueData();