const express = require('express');
const path = require('path');
const faceRoutes = require('./src/routes/faceRoutes');

const app = express();

// Configuración para recibir Base64 grandes
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Rutas de la API
app.use('/api/face', faceRoutes);

// Documentación
app.get('/openapi.json', (req, res) => {
    res.sendFile(path.join(__dirname, 'config/openapi.json'));
});

app.get('/docs', (req, res) => {
    res.send(`
        <!doctype html>
        <html>
          <head><title>API Docs</title><meta charset="utf-8" /></head>
          <body>
            <script id="api-reference" data-url="/openapi.json"></script>
            <script src="https://cdn.jsdelivr.net/npm/@scalar/api-reference"></script>
          </body>
        </html>
    `);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor en: http://localhost:${PORT}`);
    console.log(`Documentación en: http://localhost:${PORT}/docs`);
});