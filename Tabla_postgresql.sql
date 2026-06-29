CREATE DATABASE corresponsabilidad;

CREATE TABLE instructores (
    id SERIAL PRIMARY KEY,
    tipo_doc VARCHAR(20) NOT NULL,
    num_doc VARCHAR(20) UNIQUE NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL, 
    correo_sena VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    intentos INT DEFAULT 0,
    bloqueado BOOLEAN DEFAULT FALSE
);

INSERT INTO instructores (tipo_doc, num_doc, nombre, apellido, correo_sena, password)
VALUES (
    'CC',
    '123456789',
    'Eyleen',
    'Matos',
    'eyleenmatos@sena.edu.co',
    '123456'
);

SELECT * FROM instructores;


SELECT current_database();
