const express = require('express');
const router = express.Router();
const service = require('../services/paisesService');

router.get('/paises', async (req, res) => {
  try {
    res.json(await service.listarPaises());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/paises', async (req, res) => {
  try {
    const created = await service.crearPais(req.body.pais_descripcion);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/paises/:id', async (req, res) => {
  try {
    const updated = await service.actualizarPais(req.params.id, req.body.pais_descripcion);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/paises/:id', async (req, res) => {
  try {
    res.json(await service.eliminarPais(req.params.id));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/paises/:id/provincias', async (req, res) => {
  try {
    res.json(await service.listarProvinciasPorPais(req.params.id));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/provincias', async (req, res) => {
  try {
    const created = await service.crearProvincia(req.body.pais_id, req.body.pro_descripcion);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/provincias/:proId', async (req, res) => {
  try {
    res.json(await service.eliminarProvincia(req.params.proId));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;