/*let nombre = "Antonio";
nombre = 24;

const persona = {
    nombre: "Ana"
    edad: 27
}
persona.apellido = "";*/

let nombre: string = "Karla";
let edad: number = 20;
let activo: boolean = true;

let precio: any = null;

nombre.toUpperCase();

/* FUNCIONES */
function saludar(nombre: string) {
    console.log(`Hola ${nombre}`);
}
saludar("Manuel");

function saludar2({nombre, edad}: {nombre: string, edad: number}) {
    console.log(`Hola ${nombre} tu edad es ${edad}`);
}
saludar2({nombre: "Ana", edad: 22});

function saludar3(persona: {nombre: string, edad: number}): number {
    const {nombre, edad} = persona;
    console.log(`Hola ${persona.nombre} tu edad es ${persona.edad}`);
    return edad;
}
let resultadoSaludar3 = saludar3({nombre: "Maria", edad: 44});

/*function procesarMensaje(mensaje: string, accion: Function) { Poner Funcion no es correcto
    accion(mensaje);
}*/

function procesarMensaje(mensaje: string, accion: (mensaje: string) => void) {
    accion(mensaje);
}

const saludarFunc = (nombre: string) : void => {
    console.log(`Hola ${nombre}`);
}

procesarMensaje("Naomi", saludarFunc);

/*PARÁMETROS OPCIONALES */
function nombreCompleto(nombre: string, apellido?: string) {
    return apellido ? `${nombre} ${apellido}` : nombre;
}
nombreCompleto("Laura", "Garcia");
nombreCompleto("Laura");

/* ARREGLOS */
const edades: number[] = [19, 20, 33, 42];
edades.push("veinte");

const valores: (string | number)[] = [29, "a", 354, "b"];

/* OBJETOS */
const productos: {
    nombre: string,
    precio: number,
    disponible?: boolean
} = {
    nombre: "Laptop",
    precio: 38434
}

interface Alumno {
    nombre: string,
    edad: number,
    numeroControl: number
}

const alumno1: Alumno = {
    nombre: "Miguel", 
    edad: 33,
    numeroControl: 23832832
}