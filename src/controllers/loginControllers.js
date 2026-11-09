
const db = require('../config/database');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Función de login
const login = async (req, res) => {
    try {

        // recibir y validar los datos
        const { cedula, contrasena } = req.body;

        if (!cedula || !contrasena) {
            return res.status(400).json({
                mensaje: 'Debes ingresar tu cedula y contraseña'
            });
        }

        //  buscar la cédula en ambas tablas
        const [alumnos] = await db.query(
            `SELECT id, nombre, apellido, cedula, contrasena
            FROM alumnos
            WHERE cedula = ?`,
            [cedula]
        );

        const [profesores] = await db.query(
            `SELECT id, nombre, apellido, cedula, contrasena
            FROM profesores
            WHERE cedula = ?`,
            [cedula]
        );

        // identificar al usuario
        let usuario;
        let tipo;

        if (alumnos.length > 0) {
            usuario = alumnos[0];
            tipo = 'alumno';

        } else if (profesores.length > 0) {
            usuario = profesores[0];
            tipo = 'profesor';

        } else {
            return res.status(401).json({
                mensaje: 'Cédula o contraseña incorrecta'
            });
        }

        // comprobar la contraseña
        const contraseñaValida = await bcrypt.compare(
            contrasena,
            usuario.contrasena
        );

        if (!contraseñaValida) {
            return res.status(401).json({
                mensaje: 'Cédula o contraseña incorrecta'
            });
        }

        //  generar el token JWT
        const token = jwt.sign(
            {
                id: usuario.id,
                cedula: usuario.cedula,
                tipo: tipo
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1d'
            }
        );

        //  devolver la respuesta
        return res.status(200).json({
            mensaje: 'Inicio de sesión exitoso',
            token: token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                apellido: usuario.apellido,
                cedula: usuario.cedula,
                tipo: tipo
            }
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            mensaje: 'Error interno del servidor'
        });
    }
};

// Exportar la función
module.exports = {
    login
};
