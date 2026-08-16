const express = require('express');
const router = express.Router();

const Patroclo =
require('../models/Patroclo');

router.get('/', async (req, res) => {
  const reportes =
    await Patroclo.find();

  res.json(reportes);
});

router.post('/', async (req, res) => {

  const nuevoReporte =
    new Patroclo(req.body);

  const guardado =
    await nuevoReporte.save();

  res.status(201).json(guardado);
});

router.put('/:id', async (req, res) => {

  const actualizado =
   await Patroclo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
   );

  res.json(actualizado);
});

router.delete('/:id', async (req, res) => {

  await Patroclo.findByIdAndDelete(
   req.params.id
  );

  res.json({
    mensaje:
      'Reporte eliminado'
  });
});

module.exports = router;