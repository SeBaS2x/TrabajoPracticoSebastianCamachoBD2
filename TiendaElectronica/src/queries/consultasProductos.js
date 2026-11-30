export async function obtenerEstadisticasPorCategoria(db) {

    const pipeline = [
        {
            $group: {
                _id: "$categoria",
                cantidadProductos: { $sum: 1 },
                stockTotal: { $sum: "$stock" },
                precioPromedio: { $avg: "$precio" },
                precioMaximo: { $max: "$precio" },
                precioMinimo: { $min: "$precio" }
            }
        }
    ];
    const resultado = await db.collection("productos")
        .aggregate(pipeline)
        .toArray();
    return resultado;
}
