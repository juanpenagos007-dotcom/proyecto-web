function extraerDatos() {

    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const city = document.getElementById("city").value;
    const profession = document.getElementById("profession").value;

    if (!name || !age || !city || !profession) {
        document.getElementById("resultado").innerHTML = 
            "Por favor completa todos los campos";
        return;
    }

    const person = {
        name,
        age,
        city,
        profession
    };

    // Destructuring 
    const { name: nombre, age: edad, profession: profesion } = person;

    document.getElementById("resultado").innerHTML = `
        ✅ <strong>Nombre:</strong> ${nombre} <br>
        ✅ <strong>Edad:</strong> ${edad} <br>
        ✅ <strong>Profesión:</strong> ${profesion}
    `;
}
