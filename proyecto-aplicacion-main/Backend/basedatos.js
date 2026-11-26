import { pool } from "./basedatos/conexion.js";

// Obtener todos los profesores
export const getProfesores = async () => {
    try {
        const [profesores] = await pool.query(
            "SELECT * FROM profesor"
        );

        return profesores;

    } catch (error) {
        console.error("Error al obtener profesores:", error);
        throw error;
    }
};

// Obtener todos los alumnos
export const getAlumnos = async () => {
    try {
        const [alumnos] = await pool.query(
            "SELECT * FROM alumnos"
        );

        return alumnos;

    } catch (error) {
        console.error("Error al obtener alumnos:", error);
        throw error;
    }
};