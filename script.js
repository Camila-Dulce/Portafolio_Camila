// AOS 
AOS.init({
    once: true,
    offset: 80,
    easing: 'ease-out-cubic'
});

// VALIDACIÓN DEL FORMULARIO
const form = document.querySelector('.form');
const inputNombre = form.querySelector('input[name="name"]');
const inputEmail  = form.querySelector('input[name="email"]');
const inputMensaje = form.querySelector('textarea[name="message"]');

// Crear mensaje de error 
function mostrarError(campo, mensaje) {
    // Evitar duplicar mensajes
    let errorExistente = campo.parentElement.querySelector('.error-msg');
    if (errorExistente) errorExistente.remove();

    const error = document.createElement('span');
    error.classList.add('error-msg');
    error.textContent = mensaje;
    campo.parentElement.appendChild(error);
    campo.classList.add('campo-error');
}

function limpiarError(campo) {
    const errorExistente = campo.parentElement.querySelector('.error-msg');
    if (errorExistente) errorExistente.remove();
    campo.classList.remove('campo-error');
}

// Limpiar errores mientras escribe
[inputNombre, inputEmail, inputMensaje].forEach(campo => {
    campo.addEventListener('input', () => limpiarError(campo));
});

form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valido = true;

    const nombre  = inputNombre.value.trim();
    const email   = inputEmail.value.trim();
    const mensaje = inputMensaje.value.trim();

    // Validar nombre
    if (nombre === '') {
        mostrarError(inputNombre, 'Por favor ingresa tu nombre.');
        valido = false;
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (email === '') {
        mostrarError(inputEmail, 'Por favor ingresa tu correo.');
        valido = false;
    } else if (!emailRegex.test(email)) {
        mostrarError(inputEmail, 'Escribe un correo válido, por ejemplo nombre@correo.com');
        valido = false;
    }

    // Validar mensaje
    if (mensaje === '') {
        mostrarError(inputMensaje, 'Por favor escribe tu mensaje.');
        valido = false;
    }

    if (valido) enviar();
});

// ENVÍO SIN RECARGAR LA PÁGINA
const boton = form.querySelector('button[type="submit"]');
const estado = document.createElement('p');
estado.className = 'estado-form';
estado.setAttribute('role', 'status');
form.appendChild(estado);

async function enviar() {
    boton.disabled = true;
    boton.textContent = 'Enviando...';
    estado.textContent = '';
    estado.classList.remove('ok', 'falla');
    try {
        const respuesta = await fetch('https://formsubmit.co/ajax/mariacamiladulce2006@gmail.com', {
            method: 'POST',
            headers: { 'Accept': 'application/json' },
            body: new FormData(form)
        });
        const datos = await respuesta.json();
        if (!respuesta.ok || String(datos.success) !== 'true') throw new Error(datos.message || 'Error');
        form.reset();
        estado.textContent = '¡Mensaje enviado! Te responderé muy pronto.';
        estado.classList.add('ok');
    } catch (err) {
        estado.textContent = 'No se pudo enviar. Inténtalo de nuevo o escríbeme por Instagram.';
        estado.classList.add('falla');
    } finally {
        boton.disabled = false;
        boton.textContent = 'Enviar Mensaje';
    }
}