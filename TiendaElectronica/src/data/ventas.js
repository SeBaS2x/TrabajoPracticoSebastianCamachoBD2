import { ObjectId } from "mongodb";

const estados = [
    "Completada",
    "Pendiente",
    "Cancelada"
];

const metodosPago = [
    "Efectivo",
    "Transferencia",
    "Debito",
    "Credito"
];

function numeroAleatorio(min, max) {

    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;
}

function elementoAleatorio(array) {

    const indice = numeroAleatorio(0, array.length - 1);

    return array[indice];
}

function generarFecha() {

    const inicio = new Date("2026-01-01T00:00:00Z");

    const fin = new Date("2026-11-26T00:00:00Z");

    const timestamp = numeroAleatorio(
        inicio.getTime(),
        fin.getTime()
    );

    return new Date(timestamp);
}

function generarEstado() {

    const valor = numeroAleatorio(1, 100);

    let estado;

    if (valor <= 75) {

        estado = estados[0];

    } else if (valor <= 90) {

        estado = estados[1];

    } else {

        estado = estados[2];
    }

    return estado;
}

function generarDetalle(productos) {

    const detalle = [];

    const cantidadProductos = numeroAleatorio(
        1,
        Math.min(5, productos.length)
    );

    while (detalle.length < cantidadProductos) {

        const producto = elementoAleatorio(productos);

        const existe = detalle.some(
            item => item.productoId.equals(producto._id)
        );

        if (!existe) {

            const item = {
                productoId: producto._id,
                cantidad: numeroAleatorio(1, 3),
                precioUnitario: producto.precio
            };

            detalle.push(item);
        }
    }

    return detalle;
}


export function generarVentas(cantidad, clientes, productos) {

    const ventas = [];

    for (let i = 0; i < cantidad; i++) {

        const cliente = elementoAleatorio(clientes);

        const venta = {
            _id: new ObjectId(),
            clienteId: cliente._id,
            fecha: generarFecha(),
            estado: generarEstado(),
            metodoPago: elementoAleatorio(metodosPago),
            detalle: generarDetalle(productos)
        };

        ventas.push(venta);
    }

    return ventas;
}