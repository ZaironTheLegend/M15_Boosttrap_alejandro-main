async function cridaSubmit1(event) {
          event.preventDefault();
          alert("Enviado Crack, Masodonte, Fiera Maquina, Bestia, Monstruo, Animal, Bicho, Fenómeno, Genio, Prodigio, Portento, Maravilla, Raro, Extraño, Singular, Inusual, Insólito, Excepcional");
          const nom = formulari.elements["nom"].value;
          alert("Hola " + nom);
        }



// ==========================================
// 1. MUNICIPIOS POR PROVINCIA
// ==========================================

const municipisPerProvincia = {
    barcelona: ["Barcelona", "Badalona", "L'Hospitalet", "Sabadell"],
    girona: ["Girona", "Figueres", "Blanes", "Olot"],
    lleida: ["Lleida", "Balaguer", "Tàrrega", "Mollerussa"],
    tarragona: ["Tarragona", "Reus", "Tortosa", "Salou"]
};


// ==========================================
// 2. SELECCIONAR LOS ELEMENTOS DEL FORMULARIO
// ==========================================

const formulario = document.getElementById("formulari");

const nom = document.getElementById("nom");
const cognoms = document.getElementById("cognoms");
const dni = document.getElementById("dni");
const dataNaixement = document.getElementById("dataNaixement");

const provincia = document.getElementById("provincia");
const municipi = document.getElementById("municipi");

const correu = document.getElementById("correu");
const contrasenya = document.getElementById("contrasenya");
const confirmarContrasenya = document.getElementById("confirmarContrasenya");

const termes = document.getElementById("termes");


// ==========================================
// 3. ESTABLECER FECHA MAXIMA (HOY)
// ==========================================

const avui = new Date();

const any = avui.getFullYear();
const mes = String(avui.getMonth() + 1).padStart(2, "0");
const dia = String(avui.getDate()).padStart(2, "0");

dataNaixement.max = `${any}-${mes}-${dia}`;


// ==========================================
// 4. VALIDACION DE DNI / NIE
// ==========================================

function validarDNI(valor) {

    const documento = valor.toUpperCase().replace(/\s/g, "");

    const letras = "TRWAGMYFPDXBNJZSQVHLCKE";

    let numero;

    // DNI: 8 numeros y una letra
    if (/^[0-9]{8}[A-Z]$/.test(documento)) {

        numero = parseInt(documento.substring(0, 8), 10);

    }

    // NIE: X, Y o Z + 7 numeros + una letra
    else if (/^[XYZ][0-9]{7}[A-Z]$/.test(documento)) {

        const nie = documento.replace("X", "0")
                             .replace("Y", "1")
                             .replace("Z", "2");

        numero = parseInt(nie.substring(0, 8), 10);

    } else {

        return false;
    }

    const letraCorrecta = letras[numero % 23];

    return documento.endsWith(letraCorrecta);
}


// ==========================================
// 5. CALCULAR EDAD
// ==========================================

function calcularEdad(fecha) {

    const nacimiento = new Date(fecha + "T00:00:00");
    const fechaActual = new Date();

    let edad = fechaActual.getFullYear() - nacimiento.getFullYear();

    const mesActual = fechaActual.getMonth();
    const mesNacimiento = nacimiento.getMonth();

    const diaActual = fechaActual.getDate();
    const diaNacimiento = nacimiento.getDate();

    if (
        mesActual < mesNacimiento ||
        (mesActual === mesNacimiento && diaActual < diaNacimiento)
    ) {
        edad--;
    }

    return edad;
}


// ==========================================
// 6. MOSTRAR ERRORES Y VALIDAR CAMPOS
// ==========================================

function mostrarEstado(campo, valido, mensaje = "") {

    campo.classList.remove("is-valid", "is-invalid");

    campo.classList.add(valido ? "is-valid" : "is-invalid");

    const error = campo.parentElement.querySelector(".invalid-feedback");

    if (error) {
        error.textContent = mensaje;
    }

    return valido;
}


function validarCampo(campo) {

    const valor = campo.value.trim();

    // NOMBRE Y APELLIDOS
    if (campo === nom || campo === cognoms) {

        if (valor === "") {
            return mostrarEstado(campo, false, "Aquest camp és obligatori.");
        }

        return mostrarEstado(campo, true);
    }


    // DNI / NIE
    if (campo === dni) {

        if (!validarDNI(valor)) {
            return mostrarEstado(campo, false, "El DNI o NIE no és vàlid.");
        }

        return mostrarEstado(campo, true);
    }


    // FECHA DE NACIMIENTO Y MAYORIA DE EDAD
    if (campo === dataNaixement) {

        if (valor === "") {
            return mostrarEstado(campo, false, "Introdueix la data de naixement.");
        }

        const fecha = new Date(valor + "T00:00:00");

        if (isNaN(fecha.getTime()) || fecha > new Date(avui.getFullYear(), avui.getMonth(), avui.getDate())) {
            return mostrarEstado(campo, false, "La data no pot ser futura.");
        }

        if (calcularEdad(valor) < 18) {
            return mostrarEstado(campo, false, "Has de tenir almenys 18 anys.");
        }

        return mostrarEstado(campo, true);
    }


    // PROVINCIA Y MUNICIPIO
    if (campo === provincia || campo === municipi) {

        if (valor === "") {
            return mostrarEstado(campo, false, "Selecciona una opció.");
        }

        return mostrarEstado(campo, true);
    }


    // CORREO ELECTRONICO
    if (campo === correu) {

        if (!campo.validity.valid || valor === "") {
            return mostrarEstado(campo, false, "Introdueix un correu electrònic vàlid.");
        }

        return mostrarEstado(campo, true);
    }


    // CONTRASEÑA
    if (campo === contrasenya) {

        const formato = /^(?=.*[A-Z])(?=.*[0-9]).{8,}$/;

        if (!formato.test(valor)) {
            return mostrarEstado(
                campo,
                false,
                "Mínim 8 caràcters, una majúscula i un número."
            );
        }

        return mostrarEstado(campo, true);
    }


    // CONFIRMAR CONTRASEÑA
    if (campo === confirmarContrasenya) {

        if (valor === "" || valor !== contrasenya.value) {
            return mostrarEstado(campo, false, "Les contrasenyes no coincideixen.");
        }

        return mostrarEstado(campo, true);
    }

    return true;
}


// ==========================================
// 7. DESPLEGABLES ENCADENADOS
// ==========================================

provincia.addEventListener("change", function () {

    const provinciaSeleccionada = provincia.value;

    municipi.innerHTML = '<option value="">Selecciona un municipi</option>';

    municipi.disabled = true;

    municipi.classList.remove("is-valid", "is-invalid");

    if (provinciaSeleccionada !== "") {

        const municipis = municipisPerProvincia[provinciaSeleccionada];

        municipis.forEach(function (nomMunicipi) {

            const opcio = document.createElement("option");

            opcio.value = nomMunicipi;
            opcio.textContent = nomMunicipi;

            municipi.appendChild(opcio);

        });

        municipi.disabled = false;
    }

    validarCampo(provincia);
});


// ==========================================
// 8. VALIDACION EN TIEMPO REAL
// ==========================================

const camps = [
    nom,
    cognoms,
    dni,
    dataNaixement,
    provincia,
    municipi,
    correu,
    contrasenya,
    confirmarContrasenya
];

camps.forEach(function (campo) {

    campo.addEventListener("input", function () {
        validarCampo(campo);
    });

    campo.addEventListener("change", function () {
        validarCampo(campo);
    });

});


// Si cambia la contraseña, volvemos a comprobar su confirmación

contrasenya.addEventListener("input", function () {

    if (confirmarContrasenya.value !== "") {
        validarCampo(confirmarContrasenya);
    }

});


// ==========================================
// 9. VALIDAR CHECKBOX
// ==========================================

termes.addEventListener("change", function () {

    termes.classList.toggle("is-invalid", !termes.checked);
    termes.classList.toggle("is-valid", termes.checked);

});


// ==========================================
// 10. ENVIAR FORMULARIO
// ==========================================

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    let formularioValido = true;

    // Comprobar todos los campos
    camps.forEach(function (campo) {

        if (!validarCampo(campo)) {
            formularioValido = false;
        }

    });

    // Comprobar aceptación de términos
    if (!termes.checked) {

        termes.classList.add("is-invalid");
        termes.classList.remove("is-valid");

        formularioValido = false;

    } else {

        termes.classList.remove("is-invalid");
        termes.classList.add("is-valid");

    }

    // Si hay errores, detener el registro
    if (!formularioValido) {
        return;
    }


    // ======================================
    // 11. GENERAR TARJETA DE CONFIRMACION
    // ======================================

    const resum = document.getElementById("resum");

    resum.innerHTML = `
        <div class="alert alert-success mt-3">
            <h4>Registre completat correctament!</h4>
            <p>L'usuari s'ha creat correctament.</p>
        </div>

        <div class="card mt-3">
            <div class="card-body">
                <h5 class="card-title">Resum de l'usuari</h5>
                <p><strong>Nom:</strong> <span id="resumNom"></span></p>
                <p><strong>Cognoms:</strong> <span id="resumCognoms"></span></p>
                <p><strong>DNI / NIE:</strong> <span id="resumDni"></span></p>
                <p><strong>Data de naixement:</strong> <span id="resumData"></span></p>
                <p><strong>Província:</strong> <span id="resumProvincia"></span></p>
                <p><strong>Municipi:</strong> <span id="resumMunicipi"></span></p>
                <p><strong>Correu:</strong> <span id="resumCorreu"></span></p>
            </div>
        </div>
    `;

    // Introducir los datos del usuario
    document.getElementById("resumNom").textContent = nom.value;
    document.getElementById("resumCognoms").textContent = cognoms.value;
    document.getElementById("resumDni").textContent = dni.value.toUpperCase();
    document.getElementById("resumData").textContent = dataNaixement.value;
    document.getElementById("resumProvincia").textContent =
        provincia.options[provincia.selectedIndex].text;
    document.getElementById("resumMunicipi").textContent = municipi.value;
    document.getElementById("resumCorreu").textContent = correu.value;

    // Ocultar formulario y mostrar resumen
    formulario.classList.add("d-none");
    resum.classList.remove("d-none");

});
