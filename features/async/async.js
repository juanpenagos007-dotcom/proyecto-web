function duplicarNumero(num) {
    return new Promise((resolve, reject) => {

        if (isNaN(num) || num === "") {
            reject(" Debes ingresar un número válido");
            return;
        }

        setTimeout(() => {
            resolve(num * 2);
        }, 2000);

    });
}

async function calcular() {

    const numero = Number(document.getElementById("numero").value);
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = " Calculando...";

    try {
        const doble = await duplicarNumero(numero);
        resultado.innerHTML = " El doble es: " + doble;
    } catch (error) {
        resultado.innerHTML = error;
    }
}
