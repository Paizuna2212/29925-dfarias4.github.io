function desmarcarOtro(id) {
    document.getElementById(id).checked = false;
}


document.addEventListener('DOMContentLoaded', () => {
    const checkboxEnviar = document.getElementById('entregaPropietario');
    const checkboxFormulario = document.getElementById('entregaTercero');
    const botonEnviar = document.getElementById('botonEnviar');
    const formularioExtra = document.getElementById('formInfoConfidencial');

    if (checkboxEnviar && botonEnviar) {
        checkboxEnviar.addEventListener('change', () => {
            botonEnviar.disabled = !checkboxEnviar.checked;
        });
    }

    if (checkboxFormulario && formularioExtra) {
        checkboxFormulario.addEventListener('change', () => {
            formularioExtra.style.display = checkboxFormulario.checked ? 'block' : 'none';
        });
    }
});

