function validarFormulario() {
    const email = document.getElementById("email").value;
    const fnacimiento = document.getElementById("fnacimiento").value;
    const telefono = document.getElementById("telefono").value;

    if (email === "" || fnacimiento === "" || telefono === "") {
        alert("Por favor, complete todos los campos.");
        return false;
    }

    // Validar formato de correo electrónico

    const emailPattern = /^[a-z][\w.-]+@\w[\w.-]+\.[\w.-]*[a-z][a-z]$/i;
    if (!emailPattern.test(email)) {
        alert("Por favor, ingrese un correo electrónico válido.");
        return false;
    }

    // Validar formato de teléfono (solo números)
    const telefonoPattern = /^[0-9]+$/;
    const valor = 10;
    if (telefono.length != valor) {
        alert("El número de teléfono debe tener 10 dígitos.");
        return false;
    }
    if (!telefonoPattern.test(telefono)) {
        alert("Por favor, ingrese un número de teléfono válido.");
        return false;
    }

    return true;
}

function enviarFormulario() {

    if (validarFormulario()) {
        document.getElementById("enviarContacto").addEventListener("click", function () {
            const boton = this;
            boton.value = "Enviando Datos...";
            boton.disabled = true;

            // Volver al estado original después de 3 segundos
            setTimeout(function () {
                boton.value = 'Enviar';
                boton.disabled = false;
                boton.form.requestSubmit();
                alert("Formulario enviado con éxito.");
            }, 3000);
        });

    }
    
    return true;
}
