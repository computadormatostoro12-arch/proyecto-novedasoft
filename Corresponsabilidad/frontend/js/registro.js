document.getElementById('formRegistro').addEventListener('submit', async (e) => {

    e.preventDefault();

    const datos = {
        tipo_doc: document.getElementById('tipo_doc').value,
        num_doc: document.getElementById('num_doc').value,
        nombre: document.getElementById('nombre').value,
        apellido: document.getElementById('apellido').value,
        correo_sena: document.getElementById('correo_sena').value,
        password: document.getElementById('password').value
    };

    try {

        const respuesta = await fetch(
            'http://localhost:3000/api/instructores/registro',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(datos)
            }
        );

        const resultado = await respuesta.json();

        document.getElementById('mensaje').innerText =
            resultado.mensaje || resultado.error;

    } catch (error) {

        document.getElementById('mensaje').innerText =
            error.message;

    }

});
