const express = require('express');
const cors = require('cors');

const app = express();

// Configuración de CORS
app.use(cors({
    origin: 'http://localhost:5173'
}));

// Permitir recibir JSON
app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
    res.send('Servidor funcionando correctamente');
});

// Ruta de usuarios
app.get('/usuarios', (req, res) => {
    res.json({
        mensaje: 'Conexión correcta entre Vue y Node.js'
    });
});

// Iniciar servidor
app.listen(3000, () => {
    console.log('Servidor funcionando en puerto 3000');
});

