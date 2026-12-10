let likes = 0;

const button = document.querySelector("#click-btn");
const minus = document.querySelector("#minus-btn");
const count = document.querySelector("#count");

button.addEventListener("click", function() {
    likes++;
    count.textContent = likes;
});

minus.addEventListener("click", function() {

        likes--;
        count.textContent = likes;
    
});