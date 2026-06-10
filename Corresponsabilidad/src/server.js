const express = require('express');
const cors = require('cors');

const app = express();

const instructoresRoutes = require('./routes/instructores.routes');

app.use(cors());
app.use(express.json());

app.use('/api/instructores', instructoresRoutes);

app.listen(3000, () => {
    console.log('Servidor funcionando');
});