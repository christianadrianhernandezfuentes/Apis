/*function saludo(req, res){
    res.send("Holaaaa");
}
*/
const db = require('../models/connection');

//Obtener todos
async function obtenerTodos(req, res) {
    try {
        const resultado = await db.query("SELECT * FROM usuarios");
        res.json(resultado.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al obtener usuarios");
    }
}

//Get de datos ID
async function usuariosid(req, res){
try {
        const { id } = req.params;
        const resultado = await db.query("SELECT * FROM usuarios WHERE id = $1", [id]);
        
        if (resultado.rows.length === 0) {
            return res.status(404).send("Usuario no encontrado");
        }
        res.json(resultado.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al buscar usuario");
    }
    res.send("datos insertados");
}


//POST
async function insertar(req, res){
    try {
            const { usuario, password } = req.body;
            const query = "INSERT INTO usuarios (usuario, password) VALUES ($1, $2) RETURNING *";
            const nuevoUsuario = await db.query(query, [usuario, password]);
            
            res.status(201).json(nuevoUsuario.rows[0]);
        } catch (err) {
            console.error(err);
            res.status(500).send("Error al insertar");
        }
        res.send("datos colocados");
}

//PUT
async function actualizar(req, res){
    try {
            const { id } = req.params;
            const { usuario, password } = req.body;
            
        
            const query = "UPDATE usuarios SET usuario = $1, password = $2 WHERE id = $3 RETURNING *";
            const resultado = await db.query(query, [usuario, password, id]);
    
            if (resultado.rowCount === 0) return res.status(404).send("Usuario no encontrado");
            
            res.json({ mensaje: "Usuario actualizado completo", usuario: resultado.rows[0] });
        } catch (err) {
            console.error(err);
            res.status(500).send("Error al actualizar");
        }
        res.send("datos colocaditos");
}

//PATCH
async function actualizarpass (req, res){
try {
        const { id } = req.params;
        const { password } = req.body;

        const query = "UPDATE usuarios SET password = $1 WHERE id = $2 RETURNING *";
        const resultado = await db.query(query, [password, id]);

        if (resultado.rowCount === 0) return res.status(404).send("Usuario no encontrado");

        res.json({ mensaje: "Contraseña actualizada", usuario: resultado.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al actualizar por el momento");
    }
    res.send("Datos exelentes");
}

//DELETE
async function eliminar(req, res){
    try {
            const { id } = req.params;
            const query = "DELETE FROM usuarios WHERE id = $1";
            const resultado =await db.query(query, [id]);
    
            if (resultado.rowCount === 0) return res.status(404).send("Usuario no encontrado");
    
            res.send("Usuario eliminado correctamente");
        } catch (err) {
            console.error(err);
            res.status(500).send("Error al eliminar");
        }
        res.send("datos colocadotes");
}

module.exports ={
    obtenerTodos,
    usuariosid,
    insertar,
    actualizar,
    actualizarpass,
    eliminar
}