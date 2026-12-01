const db = require('../db/connection');

async function listarPaises() {
  const [rows] = await db.query(
    'SELECT pais_id, pais_descripcion FROM paises ORDER BY pais_descripcion ASC'
  );
  return rows;
}

async function crearPais(descripcion) {
  const limpia = (descripcion || '').trim();
  if (!limpia) throw new Error('La descripción del país es obligatoria.');
  const [result] = await db.query(
    'INSERT INTO paises (pais_descripcion) VALUES (?)',
    [limpia]
  );
  return { pais_id: result.insertId, pais_descripcion: limpia };
}

async function actualizarPais(id, descripcion) {
  const limpia = (descripcion || '').trim();
  if (!limpia) throw new Error('La descripción del país es obligatoria.');
  const [result] = await db.query(
    'UPDATE paises SET pais_descripcion = ? WHERE pais_id = ?',
    [limpia, id]
  );
  if (result.affectedRows === 0) throw new Error('País no encontrado.');
  return { pais_id: Number(id), pais_descripcion: limpia };
}

async function eliminarPais(id) {
  const [result] = await db.query('DELETE FROM paises WHERE pais_id = ?', [id]);
  if (result.affectedRows === 0) throw new Error('País no encontrado.');
  return { deleted: true };
}

async function listarProvinciasPorPais(paisId) {
  const [rows] = await db.query(
    'SELECT pro_id, pais_id, pro_descripcion FROM provincias WHERE pais_id = ? ORDER BY pro_descripcion ASC',
    [paisId]
  );
  return rows;
}

async function crearProvincia(paisId, descripcion) {
  const limpia = (descripcion || '').trim();
  if (!paisId || !limpia) throw new Error('País y descripción de provincia son obligatorios.');
  const [result] = await db.query(
    'INSERT INTO provincias (pais_id, pro_descripcion) VALUES (?, ?)',
    [paisId, limpia]
  );
  return { pro_id: result.insertId, pais_id: Number(paisId), pro_descripcion: limpia };
}

async function eliminarProvincia(proId) {
  const [result] = await db.query('DELETE FROM provincias WHERE pro_id = ?', [proId]);
  if (result.affectedRows === 0) throw new Error('Provincia no encontrada.');
  return { deleted: true };
}

module.exports = {
  listarPaises,
  crearPais,
  actualizarPais,
  eliminarPais,
  listarProvinciasPorPais,
  crearProvincia,
  eliminarProvincia
};