// File: app_api/routes/index.js
const express = require('express');
const router = express.Router();
const ctrlArticles = require('../controllers/articles');
const ctrlAuth = require('../controllers/authentication'); // Assuming this exists

router.route('/articles')
    .get(ctrlArticles.articlesList)
    .post(ctrlArticles.articlesCreate);

router.route('/articles/:articleid')
    .get(ctrlArticles.articlesReadOne)
    .put(ctrlArticles.articlesUpdateOne) // <-- Ensures the update route is active
    .delete(ctrlArticles.articlesDeleteOne);

router.post('/register', ctrlAuth.register);
router.post('/login', ctrlAuth.login);

module.exports = router;