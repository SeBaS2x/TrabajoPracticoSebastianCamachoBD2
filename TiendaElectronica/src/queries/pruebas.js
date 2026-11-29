import { conectarDB, desconectarDB } from "../config/conexion.js";

async function main() {

    try {

        const db = await conectarDB();

        const pipeline = [
        {
            $match: {
                precio: {
                    $gt: 100000
                }
                }
            }
        
        ];

        const resultado = await db.collection("productos")
        .aggregate(pipeline)
        .toArray();

    console.table(resultado);

    console.log("Cantidad de productos:", resultado.length);

    } catch (error) {

        console.error("Error:", error.message);

        process.exitCode = 1;

    } finally {

        await desconectarDB();

        console.log("Conexion cerrada");
    }
}

main();