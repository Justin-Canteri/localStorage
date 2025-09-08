document.addEventListener("DOMContentLoaded", function(){
    buttonText.addEventListener("click", function(){
        const dato = document.getElementById("inputText");
        localStorage.setItem("dato", dato.value);
    })
});