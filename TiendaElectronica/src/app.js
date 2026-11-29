
import { conectarDB, desconectarDB } from "./config/conexion.js";

async function main() {
    try {
        const db = await conectarDB();

        console.log("Base de datos:", db.databaseName);

    } catch (error) {
        console.error("Error de conexion:", error.message);

    } finally {
        await desconectarDB();
    }
}

main();
