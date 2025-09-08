document.addEventListener("DOMContentLoaded", function(){


    const ingreso = document.getElementById("data");
    const dato =localStorage.getItem("dato");
    ingreso.innerHTML = dato;
});