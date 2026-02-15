function verificarVocalFinal(cadena) {
    return new Promise((resolve, reject) => {
        const ultima = cadena.slice(-1).toLowerCase();
        const vocales = ["a", "e", "i", "o", "u"];

        if (vocales.includes(ultima)) {
            resolve(ultima);
        } else {
            reject("La palabra no termina en vocal");
        }
    });
}

function validar() {
    const texto = document.getElementById("texto").value;
    const resultado = document.getElementById("resultado");

    verificarVocalFinal(texto)
        .then(vocal => {
            resultado.textContent = `✅ La palabra termina en una vocal: ${vocal}`;
            resultado.style.color = "green";
        })
        .catch(error => {
            resultado.textContent = `❌ ${error}`;
            resultado.style.color = "red";
        });
}
