
const db = require('../config/database');
const bcrypt = require('bcrypt');



const obtenerProfesores = async (req, res) => {
    try {
        const [profesores] = await db.query(
            `SELECT id, nombre, apellido, cedula,
            correo, materia FROM profesores`
        );

        res.status(200).json(profesores);

    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};



const obtenerProfesor = async (req, res) => {
    try {
        const [profesores] = await db.query(
            `SELECT id, nombre, apellido, cedula,
            correo, materia
            FROM profesores WHERE id = ?`,
            [req.params.id]
        );

        if (profesores.length === 0) {
            return res.status(404).json({
                mensaje: 'Profesor no encontrado'
            });
        }

        res.status(200).json(profesores[0]);

    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};



const crearProfesor = async (req, res) => {
    try {
        const {
            nombre,
            apellido,
            contrasena,
            cedula,
            correo,
            materia
        } = req.body;

        if (!nombre || !apellido || !contrasena ||
            !cedula || !correo || !materia) {

            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }


        const contrasenaHash = await bcrypt.hash(contrasena, 10);

        const [resultado] = await db.query(
            `INSERT INTO profesores
            (nombre, apellido, contrasena, cedula, correo, materia)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                nombre,
                apellido,
                contrasenaHash,
                cedula,
                correo,
                materia
            ]
        );


        res.status(201).json({
            mensaje: 'Profesor creado correctamente',
            id: resultado.insertId
        });


    } catch (error) {
        res.status(400).json({
            mensaje: error.message
        });
    }
};



const actualizarProfesor = async (req, res) => {
    try {
        const {
            nombre,
            apellido,
            contrasena,
            cedula,
            correo,
            materia
        } = req.body;

        if (!nombre || !apellido || !cedula ||
            !correo || !materia) {

            return res.status(400).json({
                mensaje: 'Faltan datos obligatorios'
            });
        }

        let consulta;
        let valores;

        if (contrasena) {
            const contrasenaHash = await bcrypt.hash(contrasena, 10);

            consulta = `UPDATE profesores SET
                nombre = ?,
                apellido = ?,
                contrasena = ?,
                cedula = ?,
                correo = ?,
                materia = ?
                WHERE id = ?`;

            valores = [
                nombre,
                apellido,
                contrasenaHash,
                cedula,
                correo,
                materia,
                req.params.id
            ];

        } else {
            consulta = `UPDATE profesores SET
                nombre = ?,
                apellido = ?,
                cedula = ?,
                correo = ?,
                materia = ?
                WHERE id = ?`;

            valores = [
                nombre,
                apellido,
                cedula,
                correo,
                materia,
                req.params.id
            ];
        }

        const [resultado] = await db.query(consulta, valores);

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Profesor no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Profesor actualizado correctamente'
        });

    } catch (error) {
        res.status(400).json({
            mensaje: error.message
        });
    }
};


const eliminarProfesor = async (req, res) => {
    try {
        const [resultado] = await db.query(
            'DELETE FROM profesores WHERE id = ?',
            [req.params.id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Profesor no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Profesor eliminado correctamente'
        });

    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};

module.exports = {
    obtenerProfesores,
    obtenerProfesor,
    crearProfesor,
    actualizarProfesor,
    eliminarProfesor
};
