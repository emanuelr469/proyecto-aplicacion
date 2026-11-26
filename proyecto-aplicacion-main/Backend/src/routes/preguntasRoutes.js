
const express = require('express');
const router = express.Router();

const {
    obtenerPreguntasAleatorias
} = require('../controllers/preguntasController');


router.get('/aleatorias', obtenerPreguntasAleatorias);

module.exports = router;
