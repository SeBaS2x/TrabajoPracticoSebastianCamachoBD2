
import { conectarDB, desconectarDB } from "./config/conexion.js";

import { generarClientes } from "./data/clientes.js";
import { generarProductos } from "./data/productos.js";
import { generarVentas } from "./data/ventas.js";


// Validar las referencias entre documentos
function validarReferencias(clientes, productos, ventas) {

    for (const venta of ventas) {

        const clienteExiste = clientes.some(
            cliente => cliente._id.equals(venta.clienteId)
        );

        if (!clienteExiste) {
            throw new Error("Cliente no encontrado");
        }

        for (const item of venta.detalle) {

            const productoExiste = productos.some(
                producto => producto._id.equals(item.productoId)
            );

            if (!productoExiste) {
                throw new Error("Producto no encontrado");
            }
        }
    }

    console.log("Todas las referencias son validas");
}


// Funcion principal del Seed
async function seed() {

    try {

        const db = await conectarDB();

        // Verificar la base de datos de destino
        if (db.databaseName !== "tienda_electronica") {
            throw new Error("Base de datos incorrecta");
        }

        // Generar documentos
        const clientes = generarClientes(30);

        const productos = generarProductos();

        const ventas = generarVentas(
            100,
            clientes,
            productos
        );

        // Validar referencias antes de eliminar datos
        validarReferencias(clientes, productos, ventas);

        // Obtener las colecciones
        const coleccionClientes = db.collection("clientes");

        const coleccionProductos = db.collection("productos");

        const coleccionVentas = db.collection("ventas");

        // Eliminar datos anteriores
        console.log("Eliminando datos anteriores...");

        await coleccionVentas.deleteMany({});
        await coleccionClientes.deleteMany({});
        await coleccionProductos.deleteMany({});

        // Insertar clientes
        const resultadoClientes =
            await coleccionClientes.insertMany(clientes);

        console.log(
            "Clientes insertados:",
            resultadoClientes.insertedCount
        );

        // Insertar productos
        const resultadoProductos =
            await coleccionProductos.insertMany(productos);

        console.log(
            "Productos insertados:",
            resultadoProductos.insertedCount
        );

        // Insertar ventas
        const resultadoVentas =
            await coleccionVentas.insertMany(ventas);

        console.log(
            "Ventas insertadas:",
            resultadoVentas.insertedCount
        );

        // Verificar cantidades
        console.log("\nVerificacion final:");

        console.log(
            "Clientes:",
            await coleccionClientes.countDocuments({})
        );

        console.log(
            "Productos:",
            await coleccionProductos.countDocuments({})
        );

        console.log(
            "Ventas:",
            await coleccionVentas.countDocuments({})
        );

        console.log("\nSeed completado correctamente");

    } catch (error) {

        console.error("Error en el Seed:", error.message);

        process.exitCode = 1;

    } finally {

        await desconectarDB();

        console.log("Conexion cerrada");
    }
}

seed();
