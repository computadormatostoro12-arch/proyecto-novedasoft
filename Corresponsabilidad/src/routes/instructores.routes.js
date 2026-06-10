const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../config/db');
const jwt = require('jsonwebtoken');

const router = express.Router();

router.post('/registro', async (req, res) => {

    try {

        const {
            tipo_doc,
            num_doc,
            nombre,
            apellido,
            correo_sena,
            password
        } = req.body;

        const hash = await bcrypt.hash(password, 10);

        await pool.query(
            `INSERT INTO instructores
            (
                tipo_doc,
                num_doc,
                nombre,
                apellido,
                correo_sena,
                password
            )
            VALUES ($1,$2,$3,$4,$5,$6)`,
            [
                tipo_doc,
                num_doc,
                nombre,
                apellido,
                correo_sena,
                hash
            ]
        );

        res.json({
            mensaje: 'Instructor registrado correctamente'
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: error.message
        });

    }

});

module.exports = router;

router.post('/login', async (req, res) => {

    try {

        const { correo_sena, password } = req.body;

        const resultado = await pool.query(
            'SELECT * FROM instructores WHERE correo_sena = $1',
            [correo_sena]
        );

        if(resultado.rows.length === 0){

            return res.status(401).json({
                error: 'Usuario no encontrado'
            });

        }

        const instructor = resultado.rows[0];

        const valido = await bcrypt.compare(
            password,
            instructor.password
        );

        if(!valido){

            return res.status(401).json({
                error: 'Contraseña incorrecta'
            });

        }

        const token = jwt.sign(
            {
                id: instructor.id,
                correo: instructor.correo_sena
            },
            'clave_secreta',
            {
                expiresIn: '1h'
            }
        );

        res.json({
            mensaje: 'Login exitoso',
            token,
            nombre: instructor.nombre
        });

    } catch(error){

        res.status(500).json({
            error: error.message
        });

    }

});