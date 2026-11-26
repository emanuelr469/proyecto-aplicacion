
const db = require('../config/database');


const enviarCodigo = async (req, res) => {
    try {
        const { alumno_id, ejercicio_id, codigo } = req.body;

        if (!alumno_id || !ejercicio_id || !codigo) {
            return res.status(400).json({
                mensaje: 'Faltan datos para enviar el código'
            });
        }

        const [resultado] = await db.query(
            `INSERT INTO entregas
            (alumno_id, ejercicio_id, codigo)
            VALUES (?, ?, ?)`,
            [alumno_id, ejercicio_id, codigo]
        );

        res.status(201).json({
            mensaje: 'Código enviado correctamente',
            entrega_id: resultado.insertId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: 'Error al enviar el código'
        });
    }
};



const enviarArchivo = async (req, res) => {
    try {
        const { alumno_id, ejercicio_id } = req.body;

        if (!alumno_id || !ejercicio_id || !req.file) {
            return res.status(400).json({
                mensaje: 'Faltan datos o no se adjuntó un archivo'
            });
        }

        const [resultado] = await db.query(
            `INSERT INTO entregas
            (alumno_id, ejercicio_id, archivo)
            VALUES (?, ?, ?)`,
            [alumno_id, ejercicio_id, req.file.filename]
        );

        res.status(201).json({
            mensaje: 'Archivo enviado correctamente',
            entrega_id: resultado.insertId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: 'Error al enviar el archivo'
        });
    }
};



module.exports = {
    enviarCodigo,
    enviarArchivo
};
