// models/User.js
// This file defines our User schema and exports the User model.

const mongoose = require('mongoose');

// Create a schema that describes what a User document looks like in MongoDB.
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    age: {
      type: Number,
      min: 0,
    },
  },
  {
    // Automatically adds createdAt and updatedAt timestamps.
    timestamps: true,
  }
);

// Export the model so it can be used in server.js routes.
module.exports = mongoose.model('User', userSchema);
