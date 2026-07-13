const formulario = document.getElementById("formCliente");
const tabla = document.getElementById("tablaClientes");

let editando = false;
let idEditar = null;

// Cargar clientes
async function cargarClientes() {

    const respuesta = await fetch("/clientes/listar");
    const clientes = await respuesta.json();

    tabla.innerHTML = "";

    clientes.forEach(cliente => {

        tabla.innerHTML += `
        <tr>

            <td>${cliente.id}</td>

            <td>${cliente.nombre}</td>

            <td>${cliente.telefono}</td>

            <td>${cliente.correo}</td>

            <td>
                <button onclick="editar(${cliente.id},'${cliente.nombre}','${cliente.telefono}','${cliente.correo}')">
                    Editar
                </button>
            </td>

            <td>
                <button onclick="eliminarCliente(${cliente.id})">
                    Eliminar
                </button>
            </td>

        </tr>
        `;

    });

}

// Guardar o editar
formulario.addEventListener("submit", async (e) => {

    e.preventDefault();

    const datos = {

        nombre: document.getElementById("nombre").value,

        telefono: document.getElementById("telefono").value,

        correo: document.getElementById("correo").value

    };

    if (editando) {

        await fetch(`/clientes/editar/${idEditar}`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(datos)

        });

        editando = false;
        idEditar = null;

    } else {

        await fetch("/clientes/guardar", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(datos)

        });

    }

    formulario.reset();

    cargarClientes();

});

// Editar
function editar(id, nombre, telefono, correo) {

    document.getElementById("nombre").value = nombre;
    document.getElementById("telefono").value = telefono;
    document.getElementById("correo").value = correo;

    editando = true;
    idEditar = id;

    document.querySelector("#formCliente button").textContent = "Actualizar Cliente";

}
// Eliminar
async function eliminarCliente(id) {

    await fetch(`/clientes/eliminar/${id}`);

    cargarClientes();

}

cargarClientes();