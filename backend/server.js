import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './src/routes/authRoutes.js';
import productRoutes from './src/routes/productRoutes.js';
import alertRoutes from './src/routes/alertRoutes.js';
import wishlistRoutes from './src/routes/wishlistRoutes.js';
import aiRoutes from './src/routes/aiRoutes.js';
import translateRoutes from './src/routes/translateRoutes.js';
import startAlertScheduler from './src/jobs/alertScheduler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/api', productRoutes);
app.use('/alerts', alertRoutes);
app.use('/wishlist', wishlistRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/translate', translateRoutes);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/shopsmart')
  .then(() => {
    console.log('MongoDB Connected');
    // Start Alert Scheduler
    startAlertScheduler();
    
    // Start Server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB Connection Error:', err.message);
  });
