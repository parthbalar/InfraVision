import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import './db.js';       // Import DB connection
import authRoutes from './routes/auth.js';
import tenderRoutes from './routes/tenderRoutes.js';
import dprRoutes from './routes/dprRoutes.js';

dotenv.config();        // Load .env variables

const app = express();

// Middleware
app.use(express.json()); // Built-in body parser
app.use(cors({
  origin: 'http://localhost:5173',           // Allow your frontend
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tenders', tenderRoutes);
app.use('/api/dpr', dprRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('Server is running');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
