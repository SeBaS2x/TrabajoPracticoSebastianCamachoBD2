/*import { conectarDB, desconectarDB } from "../config/conexion.js";

async function main() {

    try {

        const db = await conectarDB();

        const pipeline = [
            {
                $group: {
                    _id: "$estado",
                    cantidad: {
                        $sum: 1
                    }
                }
            }
        ];

        const resultado = await db.collection("ventas")
            .aggregate(pipeline)
            .toArray();

        console.table(resultado);

    } catch (error) {

        console.error("Error:", error.message);
        process.exitCode = 1;

    } finally {

        await desconectarDB();

        console.log("Conexion cerrada");
    }
}

main();*/

import assert from "node:assert/strict";

import { conectarDB, desconectarDB } from "../config/conexion.js";
import { obtenerVentasCompletadas } from "./consultasVentas.js";
import { obtenerEstadisticasPorCategoria } from "./consultasProductos.js";
import { obtenerVentasPorMetodoPago } from "./consultasVentas.js";

async function main() {

    try {

        const db = await conectarDB();
        
        const cantidad = await obtenerVentasCompletadas(db);
        console.log("\n--- VENTAS COMPLETADAS ---");
        console.log("Cantidad:", cantidad);

        const estadisticas = await obtenerEstadisticasPorCategoria(db);
        console.log("\n--- ESTADISTICAS POR CATEGORIA ---");
        console.table(estadisticas);

        const ventasPorPago = await obtenerVentasPorMetodoPago(db);
        console.log("\n--- VENTAS POR METODO DE PAGO ---");
        console.table(ventasPorPago);

         // PRUEBAS AUTOMATICAS
        console.log("\n--- PRUEBAS DE CONSISTENCIA ---");

        // Prueba 1: ventas completadas
        const ventasReales = await db.collection("ventas")
            .countDocuments({ estado: "Completada" });

        assert.equal(
            cantidad,
            ventasReales,
            "La cantidad de ventas completadas no coincide"
        );

        console.log("[OK] Pipeline 1: ventas completadas");

        // Prueba 2: cantidad de productos
        const productosAgrupados = estadisticas.reduce(
            (acumulador, categoria) =>
                acumulador + categoria.cantidadProductos,
            0
        );

        const productosReales = await db.collection("productos")
            .countDocuments({});

        assert.equal(
            productosAgrupados,
            productosReales,
            "La cantidad de productos no coincide"
        );

        console.log("[OK] Pipeline 2: cantidad de productos");

        // Prueba 3: ventas por metodo de pago
        const totalVentasPorPago = ventasPorPago.reduce(
            (acumulador, venta) =>
                acumulador + venta.cantidadVentas,
            0
        );

        assert.equal(
            totalVentasPorPago,
            cantidad,
            "Las ventas por metodo de pago no coinciden"
        );

        console.log("[OK] Pipeline 3: ventas por metodo de pago");

        // Prueba 4: stock total
        const productos = await db.collection("productos")
            .find({})
            .toArray();

        const stockReal = productos.reduce(
            (acumulador, producto) =>
                acumulador + producto.stock,
            0
        );

        const stockAgrupado = estadisticas.reduce(
            (acumulador, categoria) =>
                acumulador + categoria.stockTotal,
            0
        );

        assert.equal(
            stockAgrupado,
            stockReal,
            "El stock total no coincide"
        );

        console.log("[OK] Stock total");

        // Prueba 5: coherencia de precios
        for (const categoria of estadisticas) {

            assert.ok(
                categoria.precioMinimo <= categoria.precioPromedio &&
                categoria.precioPromedio <= categoria.precioMaximo,
                "Precios inconsistentes en " + categoria._id
            );
        }

        console.log("[OK] Coherencia de precios");

        console.log("\nTodas las pruebas fueron exitosas");

    } catch (error) {

        console.error("Error:", error.message);
        process.exitCode = 1;

    } finally {

        await desconectarDB();

        console.log("Conexion cerrada");
    }
}

main();
