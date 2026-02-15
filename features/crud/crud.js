//variables globales
let editIndex = null;

//funcion guardar
function guardar() {
    const persona = {
        nombre: document.getElementById("fullName").value,
        documento: document.getElementById("document").value,
        usuario: document.getElementById("username").value,
        email: document.getElementById("email").value,
        estado: document.getElementById("settings").value
    };

    if (!persona.nombre || !persona.documento || !persona.usuario || !persona.email || !persona.estado) {
        alert("Complete todos los campos");
        return;
    }

    let personas = JSON.parse(localStorage.getItem("personas")) || [];

      // AQUÍ MISMO VA LA VALIDACIÓN DE DUPLICADOS 
    let duplicado = personas.some((p, index) => {
        if (editIndex !== null && index === editIndex) {
            return false;
        }
        return (
            p.documento === persona.documento ||
            p.usuario === persona.usuario ||
            p.email === persona.email
        );
    });

    if (duplicado) {
        alert("Ya existe un registro con el mismo documento, usuario o correo.");
        return;
    }



    if (editIndex === null) {
        personas.push(persona); // CREAR
    } else {
        personas[editIndex] = persona; // EDITAR
        editIndex = null;
    }

    localStorage.setItem("personas", JSON.stringify(personas));
    limpiarFormulario();
    mostrar();
}


//funcion mostrar
function mostrar() {
    let personas = JSON.parse(localStorage.getItem("personas")) || [];
    let tabla = document.getElementById("tablaBody");

    tabla.innerHTML = "";

    personas.forEach((p, index) => {
        tabla.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${p.nombre}</td>
                <td>${p.documento}</td>
                <td>${p.usuario}</td>
                <td>
                    <span class="status ${p.estado}">
                        ${p.estado}
                    </span>
                </td>
                <td>
                    <button class="btn-icon" onclick="editar(${index})">✏️</button>
                    <button class="btn-icon" onclick="eliminar(${index})">🗑️</button>
                </td>
            </tr>
        `;
    });
}

mostrar();

//funcion editar
function editar(index) {
    let personas = JSON.parse(localStorage.getItem("personas"));

    document.getElementById("fullName").value = personas[index].nombre;
    document.getElementById("document").value = personas[index].documento;
    document.getElementById("username").value = personas[index].usuario;
    document.getElementById("email").value = personas[index].email;
    document.getElementById("settings").value = personas[index].estado;

    editIndex = index;
}

//funcion eliminar 
function eliminar(index) {
    let personas = JSON.parse(localStorage.getItem("personas"));

    if (confirm("¿Seguro que desea eliminar este registro?")) {
        personas.splice(index, 1);
        localStorage.setItem("personas", JSON.stringify(personas));
        mostrar();
    }
}

//limpiar formulario
function limpiarFormulario() {
    document.querySelector(".crud-form").reset();
    editIndex = null;
}
