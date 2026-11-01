/*  COVARRUBIAS OSUNA DAIRY KARIME
    PROG WEB    10-11
*/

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
console.log("\n=========================================\n",
            "\t\t\t1. FUNCIÓN TRADICIONAL",
            "\n========================================="
);
function estaDisponible(producto) {
    if (producto.stock > 0) {
        return true;
    } else {
        return false;
    }
}
console.log("¿Está disponible?", estaDisponible(productos[0]));


/*2. Crear una función anónima llamada calcularPrecioFinal que reciba un producto y calcule su precio 
considerando el descuento. Si el producto tiene descuento igual a 0 o null, deberá regresar el precio 
original. */
console.log("\n=========================================\n",
            "\t\t\t2. FUNCIÓN ANÓNIMA",
            "\n========================================="
);
const calcularPrecioFinal = function(producto) {
    if (!producto.descuento) {
        return producto.precio;
    }
    return producto.precio * (1 - producto.descuento / 100);
}
console.log("Precio final:", calcularPrecioFinal(productos[0]));


/*3. Crear una función de flecha anónima llamada crearDescripcion que reciba un producto y regrese 
un texto con el formato: “Laptop cuesta $15000 y tiene 4 unidades disponibles.” Debe utilizarse un 
template string. */
console.log("\n=========================================\n",
            "\t\t\t3. FLECHA ANÓNIMA",
            "\n========================================="
);
const crearDescripcion = (producto) => {
    return `${producto.nombre} cuesta $${producto.precio} y tiene ${producto.stock} unidades disponibles.`;
}
console.log(crearDescripcion(productos[0]));

/*4. Utilizando destructuring, obtener del primer producto las propiedades nombre, precio y stock, y 
mostrar en consola: Producto: Laptop, Precio: $15000 y Stock: 4. Después del destructuring no se 
debe acceder nuevamente mediante productos[0].nombre, productos[0].precio o productos[0].stock */
console.log("\n=========================================\n",
            "\t\t\t4. DESTRUCTURACIÓN",
            "\n========================================="
);
const {nombre, precio, stock} = productos[0];
console.log(`Producto: ${nombre}, Precio: $${precio} y Stock: ${stock}`);


/*5. Utilizando map(), crear un nuevo arreglo llamado productosResumen. Cada elemento debe
contener: nombre en mayúsculas, precioOriginal, precioFinal utilizando calcularPrecioFinal(), y
disponibilidad con el valor “Disponible” o “Agotado” utilizando estaDisponible(). */
console.log("\n===========================================\n",
            "\t\t\t5. PRODUCTOS RESUMEN",
            "\n==========================================="
);
const productosResumen = productos.map((producto) => ({
    nombre: producto.nombre.toUpperCase(),
    precioOriginal: producto.precio,
    precioFinal: calcularPrecioFinal(producto),
    disponibilidad: estaDisponible(producto) ? "Disponible" : "Agotado"
}));
console.log(productosResumen);


/*6. Utilizando el spread operator, crear un nuevo arreglo llamado productosActualizados. Cada
producto debe conservar todas sus propiedades originales y agregar una propiedad estado con el
valor “Con existencias” si el stock es mayor que 0, o “Sin existencias” si el stock es 0. */
console.log("\n=========================================\n",
            "\t\t\t6. SPREAD OPERATOR",
            "\n========================================="
);
const productosActualizados = productos.map((producto) =>({
    ...producto,
    estado: producto.stock > 0 ? "Con existencias" : "Sin existencias"
}));
console.log(productosActualizados);


/*7. Utilizando filter(), crear un arreglo llamado productosDisponibles que contenga únicamente
productos con stock mayor que 0 y precio menor o igual a $1500. */
console.log("\n=========================================\n",
            "\t7. filter(): 'PRODUCTOS DISPONIBLES'",
            "\n========================================="
);
const productosDisponibles = productos.filter(
    (producto) => producto.stock > 0 && producto.precio <= 1500
);
console.log(productosDisponibles);


/*8. Utilizando filter(), crear otro arreglo que contenga únicamente productos cuya categoría sea
“Tecnología” y que además tengan existencias. Para comparar la categoría debe utilizarse ===. */
console.log("\n==========================================\n",
            "\t\t\t8. filter(): 'TECNOLOGÍA'",
            "\n=========================================="
);
const tecnologiaExistencias = productos.filter(
    (producto) => producto.categoria === "Tecnología" && producto.stock > 0
);
console.log(tecnologiaExistencias);


/*9. Utilizando filter() y map() de manera encadenada, obtener únicamente los productos que tengan
descuento y generar un arreglo de textos con el formato: “Laptop: $13500”. Debe reutilizarse la
función calcularPrecioFinal() */
console.log("\n==========================================\n",
            "\t\t\t9. filter() Y map()",
            "\n=========================================="
);
const txtDescuento = productos.filter((producto) => producto.descuento).map((producto) => `${producto.nombre}: $${calcularPrecioFinal(producto)}`);
console.log(txtDescuento);
 

/*10. Utilizando filter() y map(), obtener un arreglo con los nombres de los productos que estén
disponibles y cuyo precio final sea menor a $1000. */
console.log("\n==========================================\n",
            "\t\t\t10. filter() Y map()",
            "\n=========================================="
);
const productosBaratos = productos.filter((producto) => estaDisponible(producto) && calcularPrecioFinal(producto) < 1000).map((producto) => producto.nombre);
console.log(productosBaratos);


/*11. Utilizando destructuring directamente en los parámetros de filter(), obtener los productos cuya
categoría sea “Accesorios” y cuyo stock sea mayor que 5. */
console.log("\n==========================================\n",
            "\t\t\t11. filter() Y map()",
            "\n=========================================="
);
const accesoriosStock = productos.filter(({categoria, stock}) => categoria === "Accesorios" && stock > 5);
console.log(accesoriosStock);