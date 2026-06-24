const token = localStorage.getItem('token');

if (!token) {
    window.location.href = 'login.html';
}

const nombre = localStorage.getItem('nombre');

document.getElementById('saludo').innerText =
    `Hola, Bienvenido Instructor/a ${nombre} 👋`;

function cerrarSesion() {

    localStorage.removeItem('token');
    localStorage.removeItem('nombre');

    window.location.href = 'login.html';

}