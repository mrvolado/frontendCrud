//variables globales
const d= document
let nameInput = d.querySelector ("#productos-select")
let priceInput = d.querySelector("#precio-pro")
let stockInput = d.querySelector("#stock-pro")
let descripcionInput = d.querySelector("#des-pro")
let imagen = d.querySelector("#imagen-pro")
let btnCreate = d.querySelector(".btn-create")
let btnEdit = d.querySelector(".btn-update");
let productUpdate;
let nameUser = d.querySelector("#nombre-usuario")
let btnLogout = d.querySelector("#btnLogout")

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

//evento al boton de formulario
btnCreate.addEventListener("click", ()=>{
    //alert("producto : "+nameInput.value)
    let dataProduct = getDataProduct();
        sendDataProduct(dataProduct);
    
})
//evento al navegador para compribar si regargo la pagina
d.addEventListener("DOMContentLoaded", ()=>{
    getUser();
    productUpdate = JSON.parse(localStorage.getItem("productEdit"))
    if(productUpdate != null){
        updateDataProduct();

    }
})

//funcion para validar el formulario y obtener los datos del formulario
let getDataProduct= ()=>{
    let product;
    if (nameInput.value && priceInput.value && stockInput.value && descripcionInput.value && imagen.src){
        product = {
            nombre: nameInput.value,
            descripcion: descripcionInput.value,
            precio: priceInput.value,
            stock: stockInput.value,
            imagen: imagen.src,
            
        };
        priceInput.value ="";
        descripcionInput.value ="";
        stockInput.value = "";
        imagen.src ="https://m.media-amazon.com/images/I/61XV8PihCwL._SY250_.jpg"
        console.log(product)
    }else{
        alert("Todos los campos son obligatorios")
    }
    return  product;
};


//funcion para recibir los datos y realizar la peticion al servidos
let sendDataProduct =async ( data )=>{
    try {
        let url ="http://localhost/backend-apiCrud/productos"
        let respuesta = await fetch (url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        if(respuesta.status == 406){
            alert("Los datos enviados no son admitidos")
        }else{
            let  mensaje = await respuesta.json()
            alert (mensaje.message)
            //location.href = "../listado-pro.html";
        }

    } catch (error) {
        console.log(error)
    }
}

//funcion para editar el producto 
let updateDataProduct =() =>{
    //agregar detos a editar en loss campos del formularios
    nameInput.value = productUpdate.nombre;
    priceInput.value = productUpdate.precio;
    stockInput.value = productUpdate.stock;
    descripcionInput.value = productUpdate.descripcion;
    imagen.src = productUpdate.imagen; 
    let product;
    //alternar el boton editar y eliminar (alternar quiere decir mostrar un boton para ocultar otro)
    let btnEdit = d.querySelector(".btn-update");
    btnCreate.classList.toggle("d-none");
    btnEdit.classList.toggle("d-none");
    //agregar evento al boton editar
    btnEdit.addEventListener("click", () => {
        product ={
            id: productUpdate.id,
            nombre: nameInput.value,
            descripcion: descripcionInput.value,
            precio: precioInput.value,
            stock: stockInput.value,
            imagen: imagen.src,
        }
        //borar info del localStorage
        localStorage.removeItem("productEdit")
        //pasr los datos del producto ala funcion
        sendUpdateProduct(product)
    })
    }


//funcion para reallizar la peticion al servidor
let sendUpdateProduct = async (pro) => {
    let url ="http://localhost/backend-apiCrud/productos"
    try {
        let respuesta = await fetch (url, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(pro)
        });
        if(respuesta.status == 406){
            alert("Los datos enviados no son admitidos")
        }else{
            let  mensaje = await respuesta.json()
            alert (mensaje.message)
            location.href = "../listado-pro.html";
        }

    } catch (error) {
        console.log(error)
    }
};


