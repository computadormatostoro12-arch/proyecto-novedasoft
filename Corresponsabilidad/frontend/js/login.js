document.getElementById('formLogin').addEventListener('submit', async (e) => {

    e.preventDefault();

    const datos = {
        correo_sena: document.getElementById('correo_sena').value,
        password: document.getElementById('password').value
    };

    const respuesta = await fetch(
        'http://localhost:3000/api/instructores/login',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        }
    );

    const resultado = await respuesta.json();

        if(resultado.token){

            localStorage.setItem('token', resultado.token);
            localStorage.setItem('nombre', resultado.nombre);

            window.location.href = 'menu.html';

    }else{

        document.getElementById('mensaje').innerText =
            resultado.error;
    }

});