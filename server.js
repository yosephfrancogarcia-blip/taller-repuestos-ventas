require('dotenv').config();

const express = require('express');
const path = require('path');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

// Rutas
const clientesRoutes = require('./routes/clientes');
const repuestosRoutes = require('./routes/repuestos');
const ventasRoutes = require('./routes/ventas');

app.use('/clientes', clientesRoutes);
app.use('/repuestos', repuestosRoutes);
app.use('/ventas', ventasRoutes);

// Página principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});