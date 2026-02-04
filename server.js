// server.js
// Entry point of the application:
// - Loads environment variables
// - Connects to MongoDB
// - Starts an Express server
// - Exposes CRUD routes to manipulate Users using Mongoose

const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load environment variables from the .env file into process.env
dotenv.config();

const connectDB = require('./config/db');
const User = require('./models/User');

const app = express();

// Middleware to parse incoming JSON bodies (required for POST/PUT)
app.use(express.json());

// Small helper to validate MongoDB ObjectId before querying
function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

/**
 * GET: Return all users
 * Route: GET /api/users
 * Mongoose method used: User.find()
 */
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find();
    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

/**
 * POST: Add a new user to the database
 * Route: POST /api/users
 * Body example: { "name": "John", "email": "john@mail.com", "age": 24 }
 * Mongoose method used: User.create()
 */
app.post('/api/users', async (req, res) => {
  try {
    const { name, email, age } = req.body;

    // Basic validation (you can extend this as needed)
    if (!name || !email) {
      return res.status(400).json({ message: 'name and email are required' });
    }

    const newUser = await User.create({ name, email, age });
    return res.status(201).json(newUser);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

/**
 * PUT: Edit a user by ID
 * Route: PUT /api/users/:id
 * Mongoose method used: User.findByIdAndUpdate()
 */
app.put('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid user id' });
    }

    const updatedUser = await User.findByIdAndUpdate(id, req.body, {
      new: true, // return the updated document
      runValidators: true, // validate updates against the schema
    });

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json(updatedUser);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

/**
 * DELETE: Remove a user by ID
 * Route: DELETE /api/users/:id
 * Mongoose method used: User.findByIdAndDelete()
 */
app.delete('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid user id' });
    }

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Return the deleted document (useful for confirming what was removed)
    return res.status(200).json(deletedUser);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// Optional root route to confirm the API is running
app.get('/', (req, res) => {
  res.send('REST API is running ✅');
});

// Start server only after DB connection is established.
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
});
