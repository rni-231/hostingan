const button = document.getElementById("highlightBu");
const highText = document.querySelectorAll(".highlight");

button.addEventListener("click", function(){
    highText.forEach(function(text){
        text.classList.toggle("active");
    })
})