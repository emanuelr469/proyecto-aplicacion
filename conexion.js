import { createPool } from "mysql2/promise";

export const pool = createPool({
    host: "localhost",
    port: 3000,
    database: "Iavoy",
    user: "root",
    password: "ette1234"
});

conexion.connect((error) => {
    if (error) {
        console.log('Error al conectar:', error.message);
        return;

    }

    console.log('Conexion con MYSQL exitosa');

});


conxion.query('SHOW TABLES', (error, resultados) => {
    if (error) {
        console.log('Error al consultar las tablas:', error.message);
        return;
    }
    console.log('Tablas encontradas:', resultados);
});
