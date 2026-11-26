const express = require('express');
const router = express.Router();

const {
    obtenerAlumnos,
    obtenerAlumno,
    crearAlumno,
    actualizarAlumno,
    eliminarAlumno
} = require('../controllers/alumnosController');


router.get('/', obtenerAlumnos);


router.get('/:id', obtenerAlumno);


router.post('/', crearAlumno);


router.put('/:id', actualizarAlumno);

router.delete('/:id', eliminarAlumno);

module.exports = router;