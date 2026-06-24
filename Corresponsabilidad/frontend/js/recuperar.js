document.getElementById('formRecuperar')
.addEventListener('submit', async (e) => {

    e.preventDefault();

    const datos = {
        correo_sena: document.getElementById('correo_sena').value,
        nuevaPassword: document.getElementById('nuevaPassword').value
    };

    try {

        const respuesta = await fetch(
            'http://localhost:3000/api/instructores/recuperar',
            {
                method: 'PUT',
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