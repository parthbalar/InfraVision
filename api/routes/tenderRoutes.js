import express from 'express';
import { extractTenderData, getUserTenders, getAllTenders } from '../controllers/tenderController.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Upload & Extract
router.post('/extract', upload.single('file'), extractTenderData);

// Get History for a specific User
router.get('/user/:userId', getUserTenders);

// Fetch all DPRs (for Governor)
router.get('/dprs', getAllTenders);



export default router;
