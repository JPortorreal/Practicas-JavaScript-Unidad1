// Programa que calcula el promedio de 5 notas
// y determina si el estudiante aprueba o reprueba

let notas = [80, 90, 75, 95, 85];

let suma = 0;

// Recorrer el arreglo y sumar las notas
for (let i = 0; i < notas.length; i++) {
    suma += notas[i];
}

// Calcular promedio
let promedio = suma / notas.length;

// Mostrar notas
console.log("Notas:");

for (let i = 0; i < notas.length; i++) {
    console.log(notas[i]);
}

// Mostrar promedio
console.log("Promedio:", promedio);

// Determinar resultado
if (promedio >= 70) {
    console.log("Estado: APROBADO");
} else {
    console.log("Estado: REPROBADO");
}