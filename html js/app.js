const alumnos = [
    {nombre: "Ana", calificacion: 80, edad: 20},
    {nombre: "Luis", calificacion: 50, edad: 22},
    {nombre: "Carlos", calificacion: 90, edad: 21}
];

const titulo = document.getElementById("titulo");
titulo.textContent = "Lista de alumnos";

function esAprobado(alumno) {
    return alumno.calificacion >= 70;
}

function mostrarAlumnos(arreglo) {
    const lista = document.getElementById("listaAlumnos");
    lista.innerHTML = ""; // Limpiar la lista

    arreglo.forEach((alumno, index) => {
        // Crear un elemento li
        const li = document.createElement("li");
        li.innerHTML = `${alumno.nombre} - ${alumno.calificacion}`
        li.className = esAprobado(alumno) ? "aprobado" : "reprobado";
        lista.appendChild(li);
    });   
}
mostrarAlumnos(alumnos);

document.querySelector("#agregar").addEventListener("click", () => {
    const nombre = document.getElementById("nombre").value.trim();
    const calificacion = Number(document.getElementById("calificacion").value);
    const edad = Number(document.getElementById("edad").value);

    alumnos.push({nombre, calificacion, edad});

    limpiarInputs();
    mostrarAlumnos(alumnos);
    mostrarMensaje("Alumno agregado con éxito.");
});

function mostrarMensaje(texto) {
    const mensaje = document.createElement("p");
    mensaje.textContent = texto;
    mensaje.style.color = "green";
    document.body.appendChild(mensaje);
    setTimeout(() => {
        mensaje.remove();
    }, 2000)
}

function limpiarInputs() {
    const inputs = document.getElementsByTagName("input");
    for (let i of inputs) {
        i.value = "";
    }
}