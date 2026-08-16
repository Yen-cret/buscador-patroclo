const mongoose = require('mongoose');

const PatrocloSchema = new mongoose.Schema({
  ubicacion: {
    type: String,
    required: true
  },
  descripcion: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model(
  'Patroclo',
  PatrocloSchema
);