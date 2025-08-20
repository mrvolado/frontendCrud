// variables globales
let usuarioInput = document.querySelector ("#usuario-input");
let contraInput = document.querySelector ("#contra-input");
let btnlogin = document.querySelector (".btn-user");

//agregar evento al boton
btnlogin.addEventListener("click", ()=>{
 //   alert("usuario: "+usuarioInput.value+"contraseña :"+contraInput.value)
    let datos = validform();
    getLogin( datos )
})


//funcion para validad destos del formularios
let validform = ()=>{
    let usuario;
    if (usuarioInput.value && contraInput.value){
        usuario = {
            "usuario":usuarioInput.value,
            "contrasena":contraInput.value
        };
        console.log(usuario);
        return usuario;
    }else{
        alert("Por favor, ingresa usuario y contraseña.")
        return;
    }
}

//funcion para recibir los datos y realizar la peticion al servidos
let getLogin =async ( data )=>{
    try {
        let url ="http://localhost/backend-apiCrud/login"
        let respuesta = await fetch (url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        if(respuesta.status == 401){
            alert("usuario o contraseña incorrectos")
            return
        }

        let datos = await respuesta.json()
        console.log(datos);
        localStorage.setItem("usuario", JSON.stringify(datos))
        alert(datos.nombre + " bienvenido")
        location.href = "index.html"

    
    } catch (error) {
        console.log(error)
    }

}
