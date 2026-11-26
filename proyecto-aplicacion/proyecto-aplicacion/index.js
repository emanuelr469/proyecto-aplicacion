const express = require("express");
const mysql = require("mysql2");

const app = express();

const conexion = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "ette1234",
    database: "Iavoy"
});

conexion.connect((error) => {
    if (error) {
        console.log(" Error al conectar con MySQL:", error);
        return;
    }

    console.log(" MySQL conectado correctamente");
});

app.listen(3000, () => {
    console.log("Servidor funcionando en http://localhost:3000");
});

