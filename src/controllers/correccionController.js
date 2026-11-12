
const db = require('../config/database');

const corregirEntrega = async (req, res) => {
    try {
        const { entrega_id, profesor_id, calificacion, observaciones } = req.body;

        if (!entrega_id || !profesor_id || calificacion === undefined) {
            return res.status(400).json({
                mensaje: 'Faltan datos para realizar la corrección'
            });
        }

        const [resultado] = await db.query(
            `INSERT INTO correcciones
            (entrega_id, profesor_id, calificacion, observaciones)
            VALUES (?, ?, ?, ?)`,
            [entrega_id, profesor_id, calificacion, observaciones || null]
        );

        res.status(201).json({
            mensaje: 'Entrega corregida correctamente',
            correccion_id: resultado.insertId
        });

    } catch (error) {
        console.error('Error al corregir la entrega:', error);

        res.status(500).json({
            mensaje: 'Error al realizar la corrección'
        });
    }
};


const obtenerCorreccion = async (req, res) => {
    try {
        const { entrega_id } = req.params;

        const [correcciones] = await db.query(
            `SELECT id, entrega_id, profesor_id, calificacion,
                    observaciones, fecha_correccion
             FROM correcciones
             WHERE entrega_id = ?`,
            [entrega_id]
        );

        res.status(200).json(correcciones);

    } catch (error) {
        console.error('Error al obtener la corrección:', error);

        res.status(500).json({
            mensaje: 'Error al obtener la corrección'
        });
    }
};

module.exports = {
    corregirEntrega,
    obtenerCorreccion
};
