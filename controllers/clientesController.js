const clientes = require('../models/clientesModel');
const path = require('path');

// Mostrar página
exports.mostrarClientes = (req, res) => {
    res.sendFile(path.join(__dirname, '../views/clientes.html'));
};

// Listar
exports.obtenerClientes = (req, res) => {
    res.json(clientes);
};

// Guardar
exports.guardarCliente = (req, res) => {

    const nuevoCliente = {
        id: clientes.length + 1,
        nombre: req.body.nombre,
        telefono: req.body.telefono,
        correo: req.body.correo
    };

    clientes.push(nuevoCliente);

    res.json({ mensaje: "Cliente guardado" });

};

// Editar
exports.editarCliente = (req, res) => {

    const id = parseInt(req.params.id);

    const cliente = clientes.find(c => c.id === id);

    if (cliente) {

        cliente.nombre = req.body.nombre;
        cliente.telefono = req.body.telefono;
        cliente.correo = req.body.correo;

    }

    res.json({ mensaje: "Cliente actualizado" });

};

// Eliminar
exports.eliminarCliente = (req, res) => {

    const id = parseInt(req.params.id);

    const indice = clientes.findIndex(c => c.id === id);

    if (indice !== -1) {

        clientes.splice(indice, 1);

    }

    res.json({ mensaje: "Cliente eliminado" });

};