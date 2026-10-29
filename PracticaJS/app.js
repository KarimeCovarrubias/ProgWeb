const productos = [
    {
        nombre: "Laptop",
        categoria: "Tecnología",
        precio: 15000,
        stock: 4,
        descuento: 10
    },
    {
        nombre: "Mouse",
        categoria: "Tecnología",
        precio: 450,
        stock: 0,
        descuento: 0
    },
    {
        nombre: "Mochila",
        categoria: "Accesorios",
        precio: 850,
        stock: 8,
        descuento: 15
    },
    {
        nombre: "Audífonos",
        categoria: "Tecnología",
        precio: 1200,
        stock: 3,
        descuento: null
    },
    {
        nombre: "Termo",
        categoria: "Accesorios",
        precio: 500,
        stock: 12,
        descuento: 5
    }
];

/* 1. Crear una función tradicional llamada estaDisponible que reciba un producto y regrese true si su 
stock es mayor que 0, o false en caso contrario */
function estaDisponible(producto) {
    if (producto.stock > 0) {
        return true;
    } else {
        return false;
    }
}

/*2. Crear una función anónima llamada calcularPrecioFinal que reciba un producto y calcule su precio 
considerando el descuento. Si el producto tiene descuento igual a 0 o null, deberá regresar el precio 
original. */
const calcularPrecioFinal = function(producto) {
    if (!producto.descuento) {
        return producto.precio;
    }
    return producto.precio * (1 - producto.descuento / 100);
}

/*3. Crear una función de flecha anónima llamada crearDescripcion que reciba un producto y regrese 
un texto con el formato: “Laptop cuesta $15000 y tiene 4 unidades disponibles.” Debe utilizarse un 
template string. */
const crearDescripcion = (producto) => {
    return `${producto.nombre} cuesta $${producto.precio} y tiene
    ${producto.stock} unidades disponibles.`
}

/*4. Utilizando destructuring, obtener del primer producto las propiedades nombre, precio y stock, y 
mostrar en consola: Producto: Laptop, Precio: $15000 y Stock: 4. Después del destructuring no se 
debe acceder nuevamente mediante productos[0].nombre, productos[0].precio o productos[0].stock */
function destructuracion() {
    const {nombre, precio, stock} = productos[0];
    console.log(`Producto: ${nombre}, Precio: $${precio} y Stock: ${stock}`);
}

function practica() {
    console.log("¿Está disponible?", estaDisponible(productos[0]));
    console.log("Precio final: ", calcularPrecioFinal(productos[0]));
    console.log(crearDescripcion(productos[0]));
    destructuracion();
}

practica();