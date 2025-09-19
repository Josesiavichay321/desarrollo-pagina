document.getElementById('formulario-contacto').addEventListener('submit', function(event) {
    event.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const mensaje = document.getElementById('mensaje').value;


    if (nombre === '' || email === '' || mensaje === '') {
        alert('Por favor, complete todos los campos.');
        return;
    }


    alert('Formulario enviado con éxito!🎉🎈');
});


