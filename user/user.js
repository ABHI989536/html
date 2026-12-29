let form = document.getElementById("userForm");
let input = document.getElementById("userName");
let message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = input.value.trim();

    if (name === "") {
        message.textContent = "Please enter your name";
        message.style.color = "red";
    } else {
        message.textContent = "Your name is: " + name;
        message.style.color = "green";
    }

});