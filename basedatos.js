import { pool } from "./basedatos/conexion.js";

const getProfesores = () -> {
    try{


        import { pool } from "./basedates/conexion.js"

    const getprofesor = async () => {

            try {

                const [profesor] = await pool.query("SELECT * FROM profesor");

                return profesor;



            } catch (error) {
                console.error(error);
            }

        };



        const getalumnos = async () => {
            try {

                const [alumnos] = await pool.query(SELECT * FROM alumnos);

                return alumnos;





            } catch (error) {
                console.error(error);
            }

        };



        const result = pool.query("SELECT nombre, apellido, contraseña, cedula, correo, materia, active from profesor");
        const [profesor] = await pool.query("SELECT * FROM profesor");
        return ["pool"] 

        const result = pool.query("SELECT nombre, apellido, contraseña, cedula, numero_tel, correo, active from alumnos");
        const [alumnos] = await pool.query("SELECT * FROM alumnos");


    }catch(error) {
        console.error(error);


    }


};