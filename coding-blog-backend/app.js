import express from 'express';
import cors from 'cors';
import { PORT } from './config/config.js';
import authRoutes from './routes/auth.route.js';
import contactRoutes from './routes/contact.route.js'; // Import new contact routes

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/contact', contactRoutes); // Use new contact routes

app.get('/', (req, res) => {
  res.send('Coding Blog API is alive and running!');
});

export default app;