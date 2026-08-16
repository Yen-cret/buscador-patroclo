require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
 process.env.MONGO_URI
)
.then(() =>
 console.log('Mongo conectado')
)
.catch(console.error);

app.use(
 '/api/patroclo',
 require('./routes/patroclo')
);

app.listen(5000, () => {
  console.log(
   'Servidor Patroclo iniciado'
  );
});