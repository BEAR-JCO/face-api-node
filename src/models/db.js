const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./faces.db');

db.serialize(() => {
    // Tabla de Rostros (Guardamos el vector como JSON string)
    db.run(`CREATE TABLE IF NOT EXISTS faces (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id TEXT NOT NULL,
        descriptor TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Tabla de Logs Globales
    // Tipo 1: Inserciones, Tipo 2: Comparaciones/Reconocimiento
    db.run(`CREATE TABLE IF NOT EXISTS global_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        type INTEGER, 
        message TEXT,
        data TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
});

module.exports = db;