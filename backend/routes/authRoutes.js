import express from 'express';
import { register, uploadIdCard, verifyFace } from '../controllers/authController.js';

const router = express.Router();

// Register endpoint
router.post('/register', register);

// Upload ID Card endpoint
router.post('/upload-id', uploadIdCard);

// Face Verification endpoint
router.post('/verify-face', verifyFace);

export default router;
