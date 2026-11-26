
const db = require('../config/database');
const bcrypt = require('bcrypt');



const obtenerAlumnos = async (req, res) => {
    try {
        const [alumnos] = await db.query(
            `SELECT id, nombre, apellido, cedula,
            telefono, correo_electronico, curso
            FROM alumnos`
        );

        res.status(200).json(alumnos);

    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};



const obtenerAlumno = async (req, res) => {
    try {
        const [alumnos] = await db.query(
            `SELECT id, nombre, apellido, cedula,
            telefono, correo_electronico, curso
            FROM alumnos WHERE id = ?`,
            [req.params.id]
        );

        if (alumnos.length === 0) {
            return res.status(404).json({
                mensaje: 'Alumno no encontrado'
            });
        }

        res.status(200).json(alumnos[0]);

    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};



const crearAlumno = async (req, res) => {
    try {
        const {
            nombre,
            apellido,
            cedula,
            contrasena,
            telefono,
            correo_electronico,
            curso
        } = req.body;

        if (!nombre || !apellido || !cedula ||
            !contrasena || !telefono ||
            !correo_electronico || !curso) {

            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        const contrasenaHash = await bcrypt.hash(contrasena, 10);

        const [resultado] = await db.query(
            `INSERT INTO alumnos
            (nombre, apellido, cedula, contrasena,
            telefono, correo_electronico, curso)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                nombre,
                apellido,
                cedula,
                contrasenaHash,
                telefono,
                correo_electronico,
                curso
            ]
        );

        res.status(201).json({
            mensaje: 'Alumno creado correctamente',
            id: resultado.insertId
        });

    } catch (error) {
        res.status(400).json({
            mensaje: error.message
        });
    }
};



const actualizarAlumno = async (req, res) => {
    try {
        const {
            nombre,
            apellido,
            cedula,
            contrasena,
            telefono,
            correo_electronico,
            curso
        } = req.body;

        if (!nombre || !apellido || !cedula ||
            !telefono || !correo_electronico || !curso) {

            return res.status(400).json({
                mensaje: 'Faltan datos obligatorios'
            });
        }

        let consulta;
        let valores;

        if (contrasena) {
            const contrasenaHash = await bcrypt.hash(contrasena, 10);

            consulta = `UPDATE alumnos SET
                nombre = ?,
                apellido = ?,
                cedula = ?,
                contrasena = ?,
                telefono = ?,
                correo_electronico = ?,
                curso = ?
                WHERE id = ?`;

            valores = [
                nombre,
                apellido,
                cedula,
                contrasenaHash,
                telefono,
                correo_electronico,
                curso,
                req.params.id
            ];

        } else {
            consulta = `UPDATE alumnos SET
                nombre = ?,
                apellido = ?,
                cedula = ?,
                telefono = ?,
                correo_electronico = ?,
                curso = ?
                WHERE id = ?`;

            valores = [
                nombre,
                apellido,
                cedula,
                telefono,
                correo_electronico,
                curso,
                req.params.id
            ];
        }

        const [resultado] = await db.query(consulta, valores);

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Alumno no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Alumno actualizado correctamente'
        });

    } catch (error) {
        res.status(400).json({
            mensaje: error.message
        });
    }
};



const eliminarAlumno = async (req, res) => {
    try {
        const [resultado] = await db.query(
            'DELETE FROM alumnos WHERE id = ?',
            [req.params.id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Alumno no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Alumno eliminado correctamente'
        });

    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};

module.exports = {
    obtenerAlumnos,
    obtenerAlumno,
    crearAlumno,
    actualizarAlumno,
    eliminarAlumno
};
