console.log("Hola")
// alert("Mi documento")

console.log("****VARIABLES****")
/* var
    Ya no se utiliza
*/

console.log("uno: ", uno)
var uno = 'variable';

if(true) {
    var x = "verdadero";
}

console.log("x: ", x)

/*====================================================================== */

/**LET */
//console.log("let y:", y);
//let y = "variable 2";

if (true) {
    var y = "verdadero 2"
}
console.log("y:", y)

/*====================================================================== */

/**Const -> constantes */
console.log("****VALORES VERDADEROS Y FALSOS****")
// Valores falsos: undefined, null, 0, '', ""
// Valores verdaderos: Los que no son falsos.

let mes = 10;
console.log("mes ", mes)
if (mes) {
    console.log("Verdadero");
} else {
    console.log("Falso");
}

/*====================================================================== */

console.log("****OPERADORES DE IGUALDAD****");

// == != -> Compara si dos valores son iguales
// === !== -> Compara si dos valores son iguales
            // y tienen el mismo tipo de dato.

mes = 10;
if (mes == "10") {
    console.log("Son iguales");
}

/*====================================================================== */

// CONCATENACIÓN
console.log("*****TEMPLATE STRING****")
let nombre = "Antonio";
let apellido = "Lopez";
let nacimiento = 2000;
console.log(`${nombre} ${apellido}: edad ${2026 - nacimiento}`)

/*====================================================================== */

console.log("****DESTRUCTURING****")
const persona = {
    nombreP: "Ana",
    edadP: 21,
}
persona.nacimientoP = 2005;
console.log("Persona", persona);

const nombrePersona = persona.nombreP;

const {nombreP: nombrePersona2, edadP,} = persona;
console.log("nombrePersona2", nombrePersona2);

/*====================================================================== */

console.log("****FUNCIONES****");

// Función tradicional
function saludar(nombre) {
    return "Hola" + nombre;
}
console.log("Función tradicional: ", saludar(" Juan"));

//Función anónima
const saludar2 = function(nombre) {
    return "Hola" + nombre;
}
console.log("Función anónima: ", saludar2(" Mariana"));

// Funciones de flecha
const cuadrado = function(num) {
    return num * num;
}
console.log("Cuadrado func flecha: ", cuadrado(2));

// Funciones de flecha
const cuadrado2 = (num) => {
    return num * num;
}
console.log("Cuadrado flecha: ", cuadrado2(2));

const cuadrado3 = (num) => num * num;
console.log("Cuadrado flecha abreviada: ", cuadrado3(2));

/*====================================================================== */

console.log("****FUNCIONES DE ARREGLOS****");
console.log("*MAP*");
const year = [2000, 2005, 2010, 2015, 2020, 2025];

let edades = year.map(el => 2026 - el);
console.log("map sencillo: ", edades);

let edades2 = year.map((el, index) => `Edad ${index+1}: ${2026-el}`);
console.log("map con index: ", edades2);

let edades3 = year.map(
    (el, index) => {
        const actual = new Date().getFullYear();
        const edad = actual - el;
        return `Edad ${index+1}: ${edad}`
    }
);
console.log("map con index y más líneas: ", edades2);

const frutas = [
    {nombre: "Manzana", cantidad: 4},
    {nombre: "Fresa", cantidad: 12},
    {nombre: "Mora azul", cantidad: 3}
];
const frutasConTipo = frutas.map(f => {
    return {
        ...f, //spread operator: copia el objeto original
        tipo: f.cantidad > 5 ? "Muchas" : "Pocas",
        nombreMostrar: `${f.nombre} - cantidad ${f.cantidad}`,
        nombre: f.nombre.toUpperCase()
    }
});
console.log("Map con objetos: ", frutasConTipo);

/*====================================================================== */

console.log("****FILTER****");
const pocas = frutas.filter(({nombre, cantidad}) => cantidad > 3 && f.nombre.startsWith("M"));
console.log("filter pocas frutas: ", pocas);
