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


router.post('/login', async (req, res) => {

    try {

        const { correo_sena, password } = req.body;

        const resultado = await pool.query(
            'SELECT * FROM instructores WHERE correo_sena = $1',
            [correo_sena]
        );

        if (resultado.rows.length === 0) {

            return res.status(401).json({
                error: 'Usuario no encontrado'
            });

        }

        const instructor = resultado.rows[0];

        // Verificar si está bloqueado
        if (instructor.bloqueado) {

            return res.status(403).json({
                error: 'Cuenta bloqueada. Restablezca la contraseña.'
            });

        }

        const valido = await bcrypt.compare(
            password,
            instructor.password
        );

        // Contraseña incorrecta
        if (!valido) {

            const intentos = instructor.intentos + 1;

            // Bloqueo al tercer intento
            if (intentos >= 3) {

                await pool.query(
                    `UPDATE instructores
                     SET intentos = $1,
                         bloqueado = TRUE
                     WHERE id = $2`,
                    [intentos, instructor.id]
                );

                return res.status(403).json({
                    error: 'Cuenta bloqueada por 3 intentos fallidos'
                });

            }

            await pool.query(
                `UPDATE instructores
                 SET intentos = $1
                 WHERE id = $2`,
                [intentos, instructor.id]
            );

            return res.status(401).json({
                error: `Contraseña incorrecta. Intento ${intentos} de 3`
            });

        }

        // Reiniciar intentos
        await pool.query(
            `UPDATE instructores
             SET intentos = 0
             WHERE id = $1`,
            [instructor.id]
        );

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

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

router.put('/recuperar', async (req, res) => {

    try {

        const { correo_sena, nuevaPassword } = req.body;

        const hash = await bcrypt.hash(nuevaPassword, 10);

        const resultado = await pool.query(
            `UPDATE instructores
             SET password = $1,
                 intentos = 0,
                 bloqueado = FALSE
             WHERE correo_sena = $2`,
            [hash, correo_sena]
        );

        if (resultado.rowCount === 0) {

            return res.status(404).json({
                error: 'Correo no encontrado'
            });

        }

        res.json({
            mensaje: 'Contraseña restablecida correctamente'
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

module.exports = router;