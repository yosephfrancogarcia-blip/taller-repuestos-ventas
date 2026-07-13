const formulario = document.getElementById("formVenta");
const tabla = document.getElementById("tablaVentas");

let editando = false;
let idEditar = null;

// Cargar ventas
async function cargarVentas() {

    const respuesta = await fetch("/ventas/listar");
    const ventas = await respuesta.json();

    tabla.innerHTML = "";

    ventas.forEach(venta => {

        tabla.innerHTML += `
            <tr>

                <td>${venta.id}</td>
                <td>${venta.cliente}</td>
                <td>${venta.repuesto}</td>
                <td>${venta.cantidad}</td>
                <td>${venta.total}</td>

                <td>
                    <button onclick="editar(${venta.id},'${venta.cliente}','${venta.repuesto}','${venta.cantidad}','${venta.total}')">
                        Editar
                    </button>
                </td>

                <td>
                    <button onclick="eliminarVenta(${venta.id})">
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

        cliente: document.getElementById("cliente").value,
        repuesto: document.getElementById("repuesto").value,
        cantidad: document.getElementById("cantidad").value,
        total: document.getElementById("total").value

    };

    if (editando) {

        await fetch(`/ventas/editar/${idEditar}`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(datos)

        });

        editando = false;
        idEditar = null;

        document.querySelector("#formVenta button").textContent = "Guardar Venta";

    } else {

        await fetch("/ventas/guardar", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(datos)

        });

    }

    formulario.reset();

    cargarVentas();

});

// Editar
function editar(id, cliente, repuesto, cantidad, total) {

    document.getElementById("cliente").value = cliente;
    document.getElementById("repuesto").value = repuesto;
    document.getElementById("cantidad").value = cantidad;
    document.getElementById("total").value = total;

    editando = true;
    idEditar = id;

    document.querySelector("#formVenta button").textContent = "Actualizar Venta";

}

// Eliminar
async function eliminarVenta(id) {

    await fetch(`/ventas/eliminar/${id}`);

    cargarVentas();

}

cargarVentas();