const express = require('express');
const router = express.Router();
const { uploadResume, uploadMiddleware } = require('../controllers/resumeController');

// POST /api/upload-resume
router.post('/upload-resume', uploadMiddleware, uploadResume);

module.exports = router;
