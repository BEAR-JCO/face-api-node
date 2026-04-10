const express = require('express');
const router = express.Router();
const faceController = require('../controllers/faceController');

router.post('/register', faceController.bulkInsert);
router.post('/identify', faceController.identify);
router.get('/logs/:type', faceController.getLogs);
router.get('/users', faceController.getAllUsers);

module.exports = router;