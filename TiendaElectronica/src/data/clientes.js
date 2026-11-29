import {ObjectId} from "mongodb";

const nombres = [
    "Juan", "Maria", "Pedro", "Lucia",
    "Carlos", "Sofia", "Martin", "Laura",
    "Diego", "Valentina"
];

const apellidos = [
    "Perez", "Garcia", "Rodriguez",
    "Gonzalez", "Lopez", "Martinez",
    "Fernandez", "Sanchez", "Romero",
    "Torres"
];

const localidades = [
    "Avellaneda",
    "Lanus",
    "Quilmes",
    "Berazategui",
    "Lomas de Zamora",
    "Sarandi"
];

const calles = [
    "Av. Mitre",
    "Av. Belgrano",
    "San Martin",
    "Rivadavia",
    "Sarmiento",
    "Alsina"
];

export function generarClientes(cantidad) {

    const clientes = [];

    for (let i = 0; i < cantidad; i++) {

        const nombre = nombres[i % nombres.length];

        const apellido = apellidos[
            Math.floor(i / nombres.length) % apellidos.length
        ];

        const cliente = {
            _id: new ObjectId(),
            nombre: nombre,
            apellido: apellido,

            email: `${nombre.toLowerCase()}.${apellido.toLowerCase()}${i + 1}@example.com`,

            telefono: `11${10000000 + i}`,

            direccion: {
                calle: calles[i % calles.length],
                numero: 100 + i * 50,
                localidad: localidades[i % localidades.length],
                provincia: "Buenos Aires"
            },

            activo: true
        };

        clientes.push(cliente);
    }

    return clientes;
}