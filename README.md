# TrabajoPracticoSebastianCamachoBD2

TiendaElectronica — MVP MongoDB

Materia: Bases de Datos 2.

División: 133.

Profesor: Juan Pablo Sosa.

Trabajo: Parcial 2 — Proyecto MVP con MongoDB.

Integrantes: Sebastian Camacho


1. Descripción del proyecto

TiendaElectronica es una aplicación de consola desarrollada con JavaScript, Node.js y MongoDB que simula el almacenamiento y análisis de información comercial de una tienda de productos electrónicos.

El objetivo principal es aplicar los conceptos de bases de datos NoSQL, modelado orientado a documentos y consultas mediante Aggregation Pipeline.

El sistema permite consultar información sobre ventas, productos, inventario y métodos de pago mediante un menú interactivo.

2. Tecnologías utilizadas

JavaScript.

Node.js.

MongoDB Community Server.

MongoDB Compass.

Driver oficial de MongoDB para Node.js.

Dotenv.

Readline/promises.

Node Assert.

Git y GitHub.

Visual Studio Code.

3. Funcionalidades

El programa permite realizar las siguientes consultas:

Obtener la cantidad de ventas completadas.

Obtener estadísticas de productos agrupados por categoría.

Obtener la cantidad de ventas completadas por método de pago.

También cuenta con:

Generación automática de datos de prueba mediante un Seed.

Validación de referencias entre documentos durante la generación de datos.

Menú interactivo por consola.

Validación de opciones ingresadas por el usuario.

Manejo de excepciones.

Pruebas automáticas de consistencia.

Cierre de la conexión a MongoDB.

4. Requisitos previos

Para ejecutar el proyecto es necesario contar con:

Node.js. Versión utilizada durante el desarrollo: 24.x.

npm.

MongoDB Community Server instalado y en ejecución.

Git.

MongoDB Compass es opcional, aunque se recomienda para visualizar los documentos y verificar las consultas.

5. Instalación y configuración

5.1. Clonar el repositorio

git clone URL_DEL_REPOSITORIO

Ingresar en la carpeta del proyecto que contiene el archivo package.json.

5.2. Instalar las dependencias

npm ci

5.3. Configurar las variables de entorno

Crear un archivo llamado .env utilizando como plantilla el archivo .env.example.

En PowerShell:

Copy-Item .env.example .env

Configuración para MongoDB local:

MONGO_URI=mongodb://127.0.0.1:27017
DB_NAME=tienda_electronica

El archivo .env no se incluye en el repositorio para evitar la exposición de configuraciones privadas o credenciales.

5.4. Generar los datos de prueba

Con MongoDB en ejecución, ejecutar:

npm run seed

5.5. Ejecutar la aplicación

npm start