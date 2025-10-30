// File: app_api/models/db.js

const mongoose = require('mongoose');

// Get the database URI from the .env file
const dbURI = process.env.MONGO_URI;

// Mongoose connection logic
mongoose.connect(dbURI);

// Log messages to the console to confirm connection status
mongoose.connection.on('connected', () => {
    console.log(`✅ Mongoose connected to ${dbURI}`);
});
mongoose.connection.on('error', err => {
    console.log('❌ Mongoose connection error:', err);
});
mongoose.connection.on('disconnected', () => {
    console.log(' Mongoose disconnected');
});

// Load the Article model so it can be used by the application
require('./article');
require('./user');