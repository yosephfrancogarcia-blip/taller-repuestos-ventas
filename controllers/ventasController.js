const ventas = require('../models/ventasModel');
const path = require('path');

// Mostrar página
exports.mostrarVentas = (req, res) => {
    res.sendFile(path.join(__dirname, '../views/ventas.html'));
};

// Listar
exports.obtenerVentas = (req, res) => {
    res.json(ventas);
};

// Guardar
exports.guardarVenta = (req, res) => {

    const nuevaVenta = {
        id: ventas.length + 1,
        cliente: req.body.cliente,
        repuesto: req.body.repuesto,
        cantidad: req.body.cantidad,
        total: req.body.total
    };

    ventas.push(nuevaVenta);

    res.json({
        mensaje: "Venta registrada correctamente"
    });

};

// Editar
exports.editarVenta = (req, res) => {

    const id = parseInt(req.params.id);

    const venta = ventas.find(v => v.id === id);

    if (venta) {

        venta.cliente = req.body.cliente;
        venta.repuesto = req.body.repuesto;
        venta.cantidad = req.body.cantidad;
        venta.total = req.body.total;

    }

    res.json({
        mensaje: "Venta actualizada"
    });

};

// Eliminar
exports.eliminarVenta = (req, res) => {

    const id = parseInt(req.params.id);

    const indice = ventas.findIndex(v => v.id === id);

    if (indice !== -1) {

        ventas.splice(indice, 1);

    }

    res.json({
        mensaje: "Venta eliminada"
    });

};