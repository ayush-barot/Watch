import express from 'express';
import { upload, uploadFile } from '../controllers/uploadController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, admin, upload.single('file'), uploadFile);

export default router;
