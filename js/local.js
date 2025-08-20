//variables locales admin
const d= document
let nameUser = d.querySelector("#nombre-usuario")
let btnLogout = d.querySelector("#btnLogout")

d.addEventListener("DOMContentLoaded", () =>{
    getUser();
});

//funcion para ponerle el nombre del usuario
let getUser = () => {;
    let user = JSON.parse(localStorage.getItem("usuario"));

    nameUser.textContent = user.nombre;
};

//evento para el boton de logout
btnLogout.addEventListener("click", () => {
    localStorage.removeItem("usuario");
    location.href = "../login.html"
});