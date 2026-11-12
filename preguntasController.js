
const db = require('../config/database');


const obtenerPreguntasAleatorias = async (req, res) => {
    try {
        const [preguntas] = await db.query(
            `SELECT 
                id,
                enunciado,
                opcion_a,
                opcion_b,
                opcion_c,
                opcion_d,
                materia,
                dificultad
            FROM preguntas
            WHERE materia = ?
            ORDER BY RAND()
            LIMIT 20`,
            ['MySQL']
        );

        res.status(200).json(preguntas);

    } catch (error) {
        console.error('Error al obtener las preguntas:', error);

        res.status(500).json({
            mensaje: 'Error al obtener las preguntas'
        });
    }
};


module.exports = {
    obtenerPreguntasAleatorias
};
