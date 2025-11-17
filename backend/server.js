// Import necessary packages
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // for parsing application/json

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));
app.use('/api/quizzes', require('./routes/quizzes'));

// 404 Error Handler
app.use((req, res, next) => {
  res.status(404).json({ message: 'Not Found' });
});

// Environment variables
const PORT = process.env.PORT || 5000;
// Fall back to localhost when no explicit Mongo connection string is provided.
const MONGO_URI =
  process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/revisiondb';

// Connect to MongoDB
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully.'))
.catch(err => console.error('MongoDB connection error:', err));

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app; // for testing purposes
