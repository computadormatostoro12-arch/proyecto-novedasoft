const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

const instructoresRoutes = require('./routes/instructores.routes');

app.use(cors());
app.use(express.json());

// Servir frontend
app.use(express.static(path.join(__dirname, '../../frontend')));

// Abrir index.html al entrar
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../../frontend/index.html'));
});

app.use('/api/instructores', instructoresRoutes);

app.listen(3000, () => {
    console.log('Servidor funcionando en http://localhost:3000');
});