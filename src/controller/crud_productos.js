const db = require('../models/connection');

// GET todos
async function obtenerProductos(req, res) {
    try {
        const resultado = await db.query("SELECT * FROM productos");
        res.json(resultado.rows);
    } catch (err) { res.status(500).send("Error"); }
}

// GET uno
async function obtenerProductoId(req, res) {
    try {
        const { id } = req.params;
        const resultado = await db.query("SELECT * FROM productos WHERE id = $1", [id]);
        res.json(resultado.rows[0]);
    } catch (err) { res.status(500).send("Error"); }
}

// POST
async function crearProducto(req, res) {
    try {
        const { nombre, precio } = req.body;
        const query = "INSERT INTO productos (nombre, precio) VALUES ($1, $2) RETURNING *";
        const resultado = await db.query(query, [nombre, precio]);
        res.status(201).json(resultado.rows[0]);
    } catch (err) { res.status(500).send("Error"); }
}

// PUT
async function actualizarProducto(req, res) {
    try {
        const { id } = req.params;
        const { nombre, precio } = req.body;
        const query = "UPDATE productos SET nombre = $1, precio = $2 WHERE id = $3 RETURNING *";
        const resultado = await db.query(query, [nombre, precio, id]);
        res.json(resultado.rows[0]);
    } catch (err) { res.status(500).send("Error"); }
}

// DELETE
async function eliminarProducto(req, res) {
    try {
        const { id } = req.params;
        await db.query("DELETE FROM productos WHERE id = $1", [id]);
        res.send("Producto eliminado");
    } catch (err) { res.status(500).send("Error"); }
}

module.exports = { obtenerProductos, 
    obtenerProductoId, 
    crearProducto, 
    actualizarProducto, 
    eliminarProducto 
};