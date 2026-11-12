
const express = require('express');
const router = express.Router();

const {
    enviarCodigo,
    enviarArchivo
} = require('../controllers/entregasController');

const upload = require('../middlewares/uploadMiddleware');


router.post('/codigo', enviarCodigo);


router.post('/archivo', upload.single('archivo'), enviarArchivo);

module.exports = router;
