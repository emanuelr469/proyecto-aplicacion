const correccionRoutes = require('./routes/correccionRoutes');
app.use('/api/correcciones', correccionRoutes);

const express = require('express');
const router = express.Router();

const {
    corregirEntrega,
    obtenerCorreccion
} = require('../controllers/correccionController');


router.post('/', corregirEntrega);


router.get('/:entrega_id', obtenerCorreccion);

module.exports = router;
