const input = document.getElementById("tarea");
const boton = document.getElementById("btn");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");
const botonEliminar = document.createElement("button");
    

botonEliminar.addEventListener("click", function () {
        li.remove();
        actualizarContador();
        botonEliminar.textContent = "X";
        botonEliminar.classList.add("Eliminar");
    });


function Contador() {
    const pendientes = document.querySelectorAll(
        "#lista .texto-tarea:not(.completada)"
    ).length;

    contador.innerHTML = "Pendientes: " + pendientes;
}

boton.addEventListener("click", function(){

    let texto = input.value;

    if(texto !== ""){

        lista.innerHTML = lista.innerHTML + "<li>" + texto + "</li>";

        input.value = "";

    }

});
   
