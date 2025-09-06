function busquedaLineal(arreglo, elemento) {
    for (let i = 0; i < arreglo.length; i++) {
        if (arreglo[i] === elemento) return i;
    }
    return -1;
}

let arreglo = [10, 20, 30, 40, 50];
let buscado = 30;

let pos = busquedaLineal(arreglo, buscado);

if (pos !== -1)
    console.log("Elemento encontrado en la posición " + pos);
else
    console.log("Elemento no encontrado");