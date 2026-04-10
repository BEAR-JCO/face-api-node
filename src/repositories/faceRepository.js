const db = require('../models/db');

class FaceRepository {
    saveFace(userId, descriptor) {
        return new Promise((resolve, reject) => {
            db.run(`INSERT INTO faces (user_id, descriptor) VALUES (?, ?)`, [userId, descriptor], (err) => {
                if (err) reject(err); else resolve();
            });
        });
    }

    getAllFaces() {
        return new Promise((resolve, reject) => {
            db.all(`SELECT user_id, descriptor FROM faces`, [], (err, rows) => {
                if (err) reject(err); else resolve(rows);
            });
        });
    }

    saveLog(type, message, data) {
        return new Promise((resolve, reject) => {
            db.run(`INSERT INTO global_logs (type, message, data) VALUES (?, ?, ?)`, [type, message, data], (err) => {
                if (err) reject(err); else resolve();
            });
        });
    }

    getLogsByType(type) {
        return new Promise((resolve, reject) => {
            db.all(`SELECT * FROM global_logs WHERE type = ?`, [type], (err, rows) => {
                if (err) reject(err); else resolve(rows);
            });
        });
    }

    getUniqueUsers() {
        return new Promise((resolve, reject) => {
            db.all(`SELECT DISTINCT user_id FROM faces`, [], (err, rows) => {
                if (err) reject(err); else resolve(rows);
            });
        });
    }
}

module.exports = new FaceRepository();