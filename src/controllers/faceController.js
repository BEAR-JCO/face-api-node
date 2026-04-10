const faceService = require('../services/faceService');
const faceRepository = require('../repositories/faceRepository');

exports.bulkInsert = async (req, res) => {
    try {
        const { userId, images } = req.body;
        let count = 0;
        
        for (const base64 of images) {
            // Se extrae el descriptor (vector) de cada imagen enviada
            const descriptor = await faceService.getDescriptorFromBase64(base64);
            if (descriptor) {
                // Se guarda el descriptor como un string JSON en SQLite
                await faceRepository.saveFace(userId, JSON.stringify(Array.from(descriptor)));
                count++;
            }
        }
        
        // Log de Tipo 1: Registro de rostros
        await faceRepository.saveLog(1, `Registro masivo: ${count} rostros`, JSON.stringify({ userId }));
        res.json({ success: true, inserted: count });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.identify = async (req, res) => {
    try {
        const { image } = req.body;
        const queryDescriptor = await faceService.getDescriptorFromBase64(image);
        
        if (!queryDescriptor) {
            return res.status(400).json({ message: "No se detectó ningún rostro en la imagen" });
        }

        const allFaces = await faceRepository.getAllFaces();
        // Inicializamos con una distancia de 1 (máxima diferencia posible)
        let bestMatch = { userId: 'Desconocido', distance: 1 };

        for (const row of allFaces) {
            const dbDescriptor = new Float32Array(JSON.parse(row.descriptor));
            const distance = faceService.calculateSimilarity(queryDescriptor, dbDescriptor);
            
            // CORRECCIÓN CRÍTICA: Se debe comparar contra la mejor distancia guardada
            if (distance < bestMatch.distance && distance < 0.6) {
                bestMatch = { userId: row.user_id, distance };
            }
        }

        // Log de Tipo 2: Resultados de identificación
        await faceRepository.saveLog(2, `Intento de identificación`, JSON.stringify(bestMatch));
        res.json(bestMatch);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getLogs = async (req, res) => {
    try {
        const logs = await faceRepository.getLogsByType(req.params.type);
        res.json(logs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getAllUsers = async (req, res) => {
    try {
        const users = await faceRepository.getUniqueUsers();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};