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
