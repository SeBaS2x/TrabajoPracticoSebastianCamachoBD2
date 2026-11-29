import {MongoClient} from "mongodb"; //libreria que Nos permite administrar las conexiones y comunicarnos con el servidor.
import dotenv from "dotenv";// carga las variables de entorno desde un archivo .env a process.env

dotenv.config();

const cliente = new MongoClient(process.env.MONGO_URI);

export async function conectarDB() {
    await cliente.connect();

    const db = cliente.db(process.env.DB_NOMBRE);

    await db.command({ ping: 1 });

    console.log("Conexion exitosa a MongoDB");

    return db;

}

export async function desconectarDB() {
    await cliente.close();
    console.log("Desconexion exitosa de MongoDB");
}