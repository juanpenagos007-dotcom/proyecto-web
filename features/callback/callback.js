// Bases de datos
const baseDatos1 = ['Canada', 'EUA', 'Mexico', 'Ecuador', 'Brazil', 'Argentina', 'Uruguay'];
const baseDatos2 = ['Japón', 'Irán', 'Corea del Sur', 'Alemania', 'Croacia', 'España', 'Inglaterra'];

const resultado = document.getElementById('resultado');

// Callback encontrado
function encontrado() {
    resultado.textContent = 'País encontrado';
    resultado.style.color = 'green';
}

// Buscar en BD2
function busquedaBaseDatos2(pais, callbackEncontrado) {
    if (baseDatos2.includes(pais)) {
        callbackEncontrado();
    } else {
        resultado.textContent = 'Dato no encontrado';
        resultado.style.color = 'red';
    }
}

// Buscar en BD1
function busquedaBaseDatos1(pais, callbackEncontrado, callbackBD2) {
    if (baseDatos1.includes(pais)) {
        callbackEncontrado();
    } else {
        callbackBD2(pais, callbackEncontrado);
    }
}

// Evento botón
document.getElementById('buscarBtn').addEventListener('click', () => {
    const pais = document.getElementById('paisInput').value.trim();
    busquedaBaseDatos1(pais, encontrado, busquedaBaseDatos2);
});

// Mostrar tablas
function mostrarBD(lista, elementoId) {
    const ul = document.getElementById(elementoId);
    lista.forEach(pais => {
        const li = document.createElement('li');
        li.textContent = pais;
        ul.appendChild(li);
    });
}

mostrarBD(baseDatos1, 'bd1');
mostrarBD(baseDatos2, 'bd2');
