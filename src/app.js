
const express = require('express');
const path = require('path');
const db = require('../database/db');

function createApp() {
  const app = express();

  app.use(express.json());
  app.use(express.static(path.join(__dirname, '..', 'public')));

  const metricas = {
    solicitudes: 0,
    errores: 0,
    inicio: Date.now()
  };

  app.use((req, res, next) => {
    metricas.solicitudes++;
    const t0 = Date.now();

    res.on('finish', () => {
      if (res.statusCode >= 500) metricas.errores++;

      if (process.env.NODE_ENV !== 'test') {
        console.log(JSON.stringify({
          nivel: 'info',
          metodo: req.method,
          ruta: req.path,
          estado: res.statusCode,
          ms: Date.now() - t0
        }));
      }
    });

    next();
  });

  app.get('/health', (req, res) => {
    res.json({ estado: 'ok' });
  });

  app.get('/metrics', (req, res) => {
    const resultado = db.prepare(
      'SELECT COUNT(*) AS total FROM tareas'
    ).get();

    res.json({
      solicitudes: metricas.solicitudes,
      errores: metricas.errores,
      tareas: resultado.total,
      segundosActivo: Math.round(
        (Date.now() - metricas.inicio) / 1000
      )
    });
  });

  app.get('/api/tareas', (req, res) => {
    const tareas = db.prepare(
      'SELECT id, titulo, completada FROM tareas ORDER BY id'
    ).all();

    res.json(tareas.map(t => ({
      ...t,
      completada: Boolean(t.completada)
    })));
  });

  app.post('/api/tareas', (req, res) => {
    const titulo =
      typeof req.body?.titulo === 'string'
        ? req.body.titulo.trim()
        : '';

    if (!titulo) {
      return res.status(400).json({
        error: 'El título es obligatorio'
      });
    }

    const resultado = db.prepare(
      'INSERT INTO tareas (titulo) VALUES (?)'
    ).run(titulo);

    res.status(201).json({
      id: Number(resultado.lastInsertRowid),
      titulo,
      completada: false
    });
  });

  app.patch('/api/tareas/:id', (req, res) => {
    const id = Number(req.params.id);

    const tarea = db.prepare(
      'SELECT id, titulo, completada FROM tareas WHERE id = ?'
    ).get(id);

    if (!tarea) {
      return res.status(404).json({
        error: 'Tarea no encontrada'
      });
    }

    const nuevaCompletada = tarea.completada ? 0 : 1;

    db.prepare(
      'UPDATE tareas SET completada = ? WHERE id = ?'
    ).run(nuevaCompletada, id);

    res.json({
      id: tarea.id,
      titulo: tarea.titulo,
      completada: Boolean(nuevaCompletada)
    });
  });

  return app;
}

module.exports = { createApp };
