
import readline from "node:readline/promises";

import {conectarDB, desconectarDB} from "./config/conexion.js";

import {obtenerVentasCompletadas, obtenerVentasPorMetodoPago} from "./queries/consultasVentas.js";

import {obtenerEstadisticasPorCategoria} from "./queries/consultasProductos.js";

function mostrarMenu() {

    console.log("\n========================================");
    console.log("          TIENDA ELECTRONICA");
    console.log("          SISTEMA DE CONSULTAS");
    console.log("========================================");

    console.log("1. Cantidad de ventas completadas");
    console.log("2. Estadisticas de productos por categoria");
    console.log("3. Ventas por metodo de pago");
    console.log("0. Salir");

    console.log("========================================");
}


async function main() {

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    try {

        const db = await conectarDB();

        let continuar = true;

        while (continuar) {

            mostrarMenu();

            const opcion = (await rl.question("Seleccione una opcion: ")).trim();
            switch (opcion) {

                case "1": {
                    const cantidad = await obtenerVentasCompletadas(db);
                    console.log("\n--- VENTAS COMPLETADAS ---");
                    console.log("Cantidad:", cantidad);

                    break;
                }

                case "2": {
                    const estadisticas = await obtenerEstadisticasPorCategoria(db);
                    console.log("\n--- ESTADISTICAS POR CATEGORIA ---");
                    console.table(estadisticas);

                    break;
                }

                case "3": {
                    const ventasPorPago = await obtenerVentasPorMetodoPago(db);
                    console.log("\n--- VENTAS POR METODO DE PAGO ---");
                    console.table(ventasPorPago);

                    break;
                }

                case "0": {
                    continuar = false;
                    console.log("\nSaliendo del sistema...");

                    break;
                }

                default: {

                    console.log("\nOpcion invalida.");

                    break;
                }
            }

            if (continuar) {

                await rl.question(
                    "\nPresione Enter para continuar..."
                );
            }
        }

    } catch (error) {

        console.error("Error:", error.message);

        process.exitCode = 1;

    } finally {

        rl.close();

        await desconectarDB();

        console.log("Conexion cerrada");
    }
}

main();
