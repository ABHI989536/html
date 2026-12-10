let heading = document.getElementById("heading");
let studentName = document.getElementById("studentName");
let btn = document.getElementById("btn");
let message = document.getElementById("status");
let lastKey = document.getElementById("lastKey");
let box = document.getElementById("box");


// A. MOUSE EVENTS

// Button click
btn.addEventListener("click", function () {
    message.textContent = "Button Clicked!";
});

// Heading double-click
heading.addEventListener("dblclick", function () {
    heading.textContent = "JavaScript Events";
});

// Mouse enter
box.addEventListener("mouseenter", function () {
    box.style.backgroundColor = "green";
});

// Mouse leave
box.addEventListener("mouseleave", function () {
    box.style.backgroundColor = "red";
});


// B. KEYBOARD EVENTS

// Display last pressed key
document.addEventListener("keydown", function (event) {
    lastKey.textContent = "Last Pressed Key: " + event.key;

    // Clear input when Escape is pressed
    if (event.key === "Escape") {
        studentName.value = "";
        message.textContent = "";
    }
});


// C. INPUT EVENTS

// Display student name while typing
studentName.addEventListener("input", function () {
    message.textContent = "Student Name: " + studentName.value;
});

// Input focus
studentName.addEventListener("focus", function () {
    studentName.style.backgroundColor = "lightyellow";
});

// Input blur
studentName.addEventListener("blur", function () {
    studentName.style.backgroundColor = "white";
});