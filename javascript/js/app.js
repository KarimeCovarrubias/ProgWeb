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

/**LET */
//console.log("let y:", y);
//let y = "variable 2";

if (true) {
    var y = "verdadero 2"
}
console.log("y:", y)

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

console.log("****OPERADORES DE IGUALDAD****");

// == != -> Compara si dos valores son iguales
// === !== -> Compara si dos valores son iguales
            // y tienen el mismo tipo de dato.

mes = 10;
if (mes == "10") {
    console.log("Son iguales");
}

// CONCATENACIÓN
console.log("*****TEMPLATE STRING****")
let nombre = "Antonio";
let apellido = "Lopez";
let nacimiento = 2000;
console.log(`${nombre} ${apellido}: edad ${2026 - nacimiento}`)

console.log("****DESTRUCTURING****")
const persona = {
    nombreP: "Ana",
    edadP: 21,
}
persona.nacimientoP = 2005;
console.log("Persona", persona);

const nombrePersona = persona.nombreP;

const {nombreP: nombrePersona2, edadP,} = persona;
console.log("nombrePersona2", nombrePersona2)