import express from 'express';
import { submitContactForm } from '../controllers/contact.controller.js';

const router = express.Router();

// Route for form submission
router.post('/submit', submitContactForm);

export default router;