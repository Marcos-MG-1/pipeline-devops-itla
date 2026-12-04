

const request = require('supertest');
const { createApp } = require('../src/app');
const db = require('../database/db');

describe('API de tareas y monitoreo', () => {
  let app;

  beforeEach(() => {
    // Limpiar la base de datos antes de cada prueba.
    db.exec('DELETE FROM tareas');
    db.exec('DELETE FROM sqlite_sequence WHERE name = \'tareas\'');

    app = createApp();
  });

  test('GET /health responde ok y confirma SQLite conectada', async () => {
    const r = await request(app).get('/health');

    expect(r.status).toBe(200);
    expect(r.body).toEqual({
      estado: 'ok',
      baseDatos: 'conectada'
    });
  });

  test('POST /api/tareas crea una tarea', async () => {
    const r = await request(app)
      .post('/api/tareas')
      .send({ titulo: 'Configurar pipeline' });

    expect(r.status).toBe(201);
    expect(r.body).toMatchObject({
      id: 1,
      titulo: 'Configurar pipeline',
      completada: false
    });
  });

  test('POST /api/tareas sin título devuelve 400', async () => {
    const r = await request(app).post('/api/tareas').send({});

    expect(r.status).toBe(400);
  });

  test('PATCH /api/tareas/:id alterna completada', async () => {
    await request(app)
      .post('/api/tareas')
      .send({ titulo: 'Escribir pruebas' });

    const r = await request(app).patch('/api/tareas/1');

    expect(r.body.completada).toBe(true);
  });

  test('PATCH de una tarea inexistente devuelve 404', async () => {
    const r = await request(app).patch('/api/tareas/99');

    expect(r.status).toBe(404);
  });

  test('GET /metrics cuenta solicitudes y tareas', async () => {
    await request(app)
      .post('/api/tareas')
      .send({ titulo: 'Medir' });

    const r = await request(app).get('/metrics');

    expect(r.body.tareas).toBe(1);
    expect(r.body.solicitudes).toBeGreaterThanOrEqual(2);
  });

  test('Genera una alerta después de cinco errores HTTP 500', async () => {
    const advertencia = jest
      .spyOn(console, 'warn')
      .mockImplementation(() => {});

    try {
      const prueba = await Promise.all(
        Array.from({ length: 5 }, () =>
          request(app).get('/no-existe')
        )
      );

      prueba.forEach(r => {
        expect(r.status).toBe(404);
      });

      // Los 404 no deben generar alertas.
      expect(advertencia).not.toHaveBeenCalled();

      // Simular errores HTTP 500 mediante una ruta de prueba
      // exclusiva de esta instancia de Express.
      app.get('/error-controlado', (req, res) => {
        res.status(500).json({ error: 'Error de prueba' });
      });

      const errores = await Promise.all(
        Array.from({ length: 5 }, () =>
          request(app).get('/error-controlado')
        )
      );

      errores.forEach(r => {
        expect(r.status).toBe(500);
      });

      expect(advertencia).toHaveBeenCalledTimes(1);
      expect(JSON.parse(advertencia.mock.calls[0][0])).toMatchObject({
        nivel: 'alerta',
        totalErrores: 5
      });
    } finally {
      advertencia.mockRestore();
    }
  });
});
