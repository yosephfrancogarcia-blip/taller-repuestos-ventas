const formulario = document.getElementById("formRepuesto");
const tabla = document.getElementById("tablaRepuestos");

let editando = false;
let idEditar = null;

// Cargar repuestos
async function cargarRepuestos() {

    const respuesta = await fetch("/repuestos/listar");
    const repuestos = await respuesta.json();

    tabla.innerHTML = "";

    repuestos.forEach(repuesto => {

        tabla.innerHTML += `
            <tr>

                <td>${repuesto.id}</td>
                <td>${repuesto.codigo}</td>
                <td>${repuesto.nombre}</td>
                <td>${repuesto.marca}</td>
                <td>${repuesto.precio}</td>
                <td>${repuesto.cantidad}</td>

                <td>
                    <button onclick="editar(${repuesto.id},'${repuesto.codigo}','${repuesto.nombre}','${repuesto.marca}','${repuesto.precio}','${repuesto.cantidad}')">
                        Editar
                    </button>
                </td>

                <td>
                    <button onclick="eliminarRepuesto(${repuesto.id})">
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

        codigo: document.getElementById("codigo").value,
        nombre: document.getElementById("nombre").value,
        marca: document.getElementById("marca").value,
        precio: document.getElementById("precio").value,
        cantidad: document.getElementById("cantidad").value

    };

    if (editando) {

        await fetch(`/repuestos/editar/${idEditar}`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(datos)

        });

        editando = false;
        idEditar = null;

        document.querySelector("#formRepuesto button").textContent = "Guardar Repuesto";

    } else {

        await fetch("/repuestos/guardar", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(datos)

        });

    }

    formulario.reset();

    cargarRepuestos();

});

// Editar
function editar(id, codigo, nombre, marca, precio, cantidad) {

    document.getElementById("codigo").value = codigo;
    document.getElementById("nombre").value = nombre;
    document.getElementById("marca").value = marca;
    document.getElementById("precio").value = precio;
    document.getElementById("cantidad").value = cantidad;

    editando = true;
    idEditar = id;

    document.querySelector("#formRepuesto button").textContent = "Actualizar Repuesto";

}

// Eliminar
async function eliminarRepuesto(id) {

    await fetch(`/repuestos/eliminar/${id}`);

    cargarRepuestos();

}

cargarRepuestos();