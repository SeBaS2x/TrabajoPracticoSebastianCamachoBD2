import { ObjectId } from "mongodb";


const catalogo = [
    // Perifericos
    ["Mouse G203", "Logitech", "Perifericos", 35000, 25],
    ["Teclado K552", "Redragon", "Perifericos", 65000, 12],
    ["Auriculares Cloud II", "HyperX", "Perifericos", 95000, 4],
    ["Mouse DeathAdder", "Razer", "Perifericos", 55000, 18],
    ["Teclado K120", "Logitech", "Perifericos", 25000, 30],

    // Componentes
    ["Ryzen 5 5600", "AMD", "Componentes", 180000, 10],
    ["Core i5 12400F", "Intel", "Componentes", 210000, 8],
    ["RAM Fury 16GB", "Kingston", "Componentes", 45000, 20],
    ["GeForce RTX 4060", "MSI", "Componentes", 480000, 3],
    ["Fuente 650W", "Corsair", "Componentes", 110000, 0],

    // Almacenamiento
    ["SSD A400 480GB", "Kingston", "Almacenamiento", 42000, 15],
    ["SSD NVMe 1TB", "Samsung", "Almacenamiento", 115000, 7],
    ["HDD 2TB", "Seagate", "Almacenamiento", 85000, 4],
    ["Pendrive 64GB", "SanDisk", "Almacenamiento", 12000, 40],
    ["SSD Blue 500GB", "Western Digital", "Almacenamiento", 55000, 9],

    // Monitores
    ["Monitor 24 IPS", "LG", "Monitores", 190000, 10],
    ["Monitor 27 Curvo", "Samsung", "Monitores", 280000, 3],
    ["Monitor 24 Gaming", "AOC", "Monitores", 240000, 6],
    ["Monitor 22 LED", "Philips", "Monitores", 150000, 12],
    ["Monitor 27 Gaming", "ASUS", "Monitores", 350000, 0],

    // Conectividad
    ["Router Archer C6", "TP-Link", "Conectividad", 65000, 15],
    ["Adaptador WiFi USB", "TP-Link", "Conectividad", 18000, 22],
    ["Switch 8 Puertos", "D-Link", "Conectividad", 45000, 5],
    ["Repetidor WiFi", "Xiaomi", "Conectividad", 28000, 4],
    ["Placa de Red PCIe", "ASUS", "Conectividad", 38000, 8],

    // Accesorios
    ["Cable HDMI 2m", "UGREEN", "Accesorios", 10000, 50],
    ["Cargador USB-C 65W", "Anker", "Accesorios", 45000, 15],
    ["Hub USB 4 Puertos", "UGREEN", "Accesorios", 22000, 3],
    ["Soporte Notebook", "Nisuta", "Accesorios", 18000, 20],
    ["Cable USB-C 1m", "Baseus", "Accesorios", 8000, 35]
];



export function generarProductos() {

    const productos = [];

    for (let i = 0; i < catalogo.length; i++) {

        const [nombre, marca, categoria, precio, stock] = catalogo[i];

        const producto = {
            _id: new ObjectId(),
            nombre: nombre,
            marca: marca,
            categoria: categoria,
            precio: precio,
            stock: stock,
            stockMinimo: 5,
            activo: true
        };

        productos.push(producto);
    }

    return productos;
}
