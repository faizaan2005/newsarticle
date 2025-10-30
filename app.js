// Load environment variables from the .env file at the very start
require('dotenv').config();

// This MUST be the second line. It connects to the database and registers all models (Article, User)
// so they are available to the rest of the application.
require('./app_api/models/db');

const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');

// Import the router files for both the API and the web pages
const apiRoutes = require('./app_api/routes/index');
const webRoutes = require('./app_server/routes/index');

const app = express();

// --- View Engine Setup ---
// Tell Express that our view files are in the 'app_server/views' directory
app.set('views', path.join(__dirname, 'app_server', 'views'));
// Set Pug as the template engine for rendering pages
app.set('view engine', 'ejs');

// --- Middleware ---
// Parse incoming JSON request bodies (for the API)
app.use(express.json());
// Parse URL-encoded request bodies (for HTML forms)
app.use(bodyParser.urlencoded({ extended: true }));

// Allows us to use HTTP verbs like PUT or DELETE in places where the client doesn't support it (like forms)
// It looks for a `_method` query parameter in the URL.
app.use(methodOverride('_method'));

// Serve static files (like CSS, images, etc.) from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// --- Routes ---
// Use the web page routes for any requests to the root URL (e.g., '/', '/about', '/new')
app.use('/', webRoutes);
// Use the API routes for any requests prefixed with '/api' (e.g., '/api/articles')
app.use('/api', apiRoutes);

// --- Server Startup ---
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`✅ Server for News Digest running at http://localhost:${port}`);
});

module.exports = app;