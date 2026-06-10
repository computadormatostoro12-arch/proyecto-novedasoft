const pool = require('../config/db');
const bcrypt = require('bcryptjs');

const registrarInstructor = async (req, res) => {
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
            (tipo_doc, num_doc, nombre, apellido, correo_sena, password)
            VALUES ($1, $2, $3, $4, $5, $6)`,
            [
                tipo_doc,
                num_doc,
                nombre,
                apellido,
                correo_sena,
                hash
            ]
        );

        res.status(201).json({
            mensaje: 'Instructor registrado correctamente'
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

module.exports = {
    registrarInstructor
};