
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

// Directorio donde se almacenará la base de datos.
const dataDir = path.join(__dirname, '..', 'data');

if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

// Crear o abrir la base de datos.
const db = new Database(
    path.join(dataDir, 'tareas.db')
);

// Crear la tabla si todavía no existe.
db.exec(`
    CREATE TABLE IF NOT EXISTS tareas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        completada INTEGER NOT NULL DEFAULT 0
    )
`);

module.exports = db;
