const express = require("express");
const mysql = require("mysql2");
const { config } = require("dotenv")
const router = express.Router()
const app = express();
config()
const conexion = mysql.createConnection({

  host: process.env.host,
  user: process.env.user,
  database: process.env.database,

});

conexion.connect((error) => {
  if (error) {
    console.log(" Error al conectar con MySQL:", error);
    return;
  }

  console.log(" MySQL conectado correctamente");
});
app.use(router)
app.listen(3000, () => {
  console.log("Servidor funcionando en http://localhost:3000");
});



const usuarioController = require('../controllers/usuarioController');


router.get('/controllers', alumnosController.obtenerAlumnos);

router.post('/controllers', porfesorController.obtenerProfesor);

module.exports = router;




