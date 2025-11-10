const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

const protectedRoutes = require('./routes/protected');
app.use('/api/protected', protectedRoutes);

const quizRoutes = require('./routes/quiz');         // ✅ Add this line
app.use('/api/quiz', quizRoutes); 

const submitRoutes = require('./routes/submit');
app.use('/api/submit', submitRoutes);


// Test route
app.get('/', (req, res) => {
  res.send('Adaptive Learning API is running');
});
// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
