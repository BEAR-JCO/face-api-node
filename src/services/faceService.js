const faceapi = require('face-api.js');
const canvas = require('canvas');
const { Canvas, Image, ImageData } = canvas;
faceapi.env.monkeyPatch({ Canvas, Image, ImageData });

const path = require('path');

class FaceService {
    constructor() {
        this.modelsLoaded = false;
    }

    async loadModels() {
        if (this.modelsLoaded) return;
        const modelPath = path.join(__dirname, '../models');
        await faceapi.nets.ssdMobilenetv1.loadFromDisk(modelPath);
        await faceapi.nets.faceLandmark68Net.loadFromDisk(modelPath);
        await faceapi.nets.faceRecognitionNet.loadFromDisk(modelPath);
        this.modelsLoaded = true;
    }

    async getDescriptorFromBase64(base64String) {
        await this.loadModels();

        // Si el string no tiene el prefijo, canvas cree que es una ruta de archivo
        // Agregamos una validación simple para asegurar el formato
        const imageSource = base64String.startsWith('data:image')
            ? base64String
            : `data:image/jpeg;base64,${base64String}`;

        try {
            const img = await canvas.loadImage(imageSource);
            const detection = await faceapi.detectSingleFace(img)
                .withFaceLandmarks()
                .withFaceDescriptor();

            return detection ? detection.descriptor : null;
        } catch (error) {
            console.error("Error al cargar imagen en Canvas:", error.message);
            throw new Error("Formato de imagen Base64 inválido o corrupto");
        }
    }

    calculateSimilarity(desc1, desc2) {
        // Distancia euclidiana: menor valor = más parecido
        return faceapi.euclideanDistance(desc1, desc2);
    }
}

module.exports = new FaceService();