const express = require('express');
const app = express();

app.use(express.json());

const schoolRoutes = require('./routes/school');

app.use('/school', schoolRoutes);

const errorHandler = require('./middlewares/errorHandler');

const port = 3000;

app.listen(port, () => {
    console.log(`El servidor está escuchando en el puerto ${port}`)
})