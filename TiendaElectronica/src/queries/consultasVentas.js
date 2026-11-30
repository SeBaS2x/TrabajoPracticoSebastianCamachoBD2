
export async function obtenerVentasCompletadas(db) {

    const pipeline = [
        {
            $match: {
                estado: "Completada"
            }
        },
        {
            $count: "ventasCompletadas"
        }
    ];

    const resultado = await db.collection("ventas")
        .aggregate(pipeline)
        .toArray();

    const cantidad = resultado[0]?.ventasCompletadas ?? 0;
    return cantidad;
}



export async function obtenerVentasPorMetodoPago(db) {

    const pipeline = [
        {
            $match: {
                estado: "Completada"
            }
        },
        {
            $group: {
                _id: "$metodoPago",
                cantidadVentas: { $sum: 1 }
            }
        }
    ];

    const resultado = await db.collection("ventas")
        .aggregate(pipeline)
        .toArray();

    return resultado;
}


