const express = require('express');
const router = express.Router();

const {
    obtenerProfesores,
    obtenerProfesor,
    crearProfesor,
    actualizarProfesor,
    eliminarProfesor
} = require('../controllers/profesorController');


router.get('/', obtenerProfesores);


router.get('/:id', obtenerProfesor);


router.post('/', crearProfesor);


router.put('/:id', actualizarProfesor);


router.delete('/:id', eliminarProfesor);

module.exports = router;