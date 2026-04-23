const express = require('express');
const mysql = require('mysql2');
const cors  = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Conexion a MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'osoTERRA1010',
    database: 'gtesenciamagica'
});

db.connect(err => {
    if (err) {
        console.error('Error al conectar con MySQL:', err.message);
        return;
    }
    console.log('Conectado con MySQL correctamente');
})

// RUTA PARA ENVIAR FORMULARIO

app.post('/usuarios', (req, res) => {
    const {nombre, correo, asunto, mensaje } = req.body;

    if (!nombre || !correo || !mensaje) {
        return res.status(400).json({error: 'Faltan campos requeridos '});
    }

    const sql = 'INSERT INTO usuarios (nombre, correo, asunto, mensaje) VALUES(?, ?, ?, ?)';

    db.query(sql, [nombre, correo, asunto, mensaje], (err, result) => {
        if (err) {
            console.error('Error al guardar:', err.message);
            return res.status(500).json({error: 'Error al guardar en la base de datos '});
        }
        res.json({ success: true, id: result.insertId });
    });
});

app.listen(3000, () => {
    console.log('Servidor funcionando en http://localhost:3000');
});