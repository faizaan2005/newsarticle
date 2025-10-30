const express = require('express');
const router = express.Router();

// Require all the necessary controllers
const ctrlPages = require('../controllers/pages');
const ctrlReviews = require('../controllers/reviews');

/* --- Static Pages Routes --- */
router.get('/', ctrlPages.home);
router.get('/categories', ctrlPages.categories);
router.get('/about', ctrlPages.about);
router.get('/contact', ctrlPages.contact);

/* --- Article CRUD Routes --- */
// Create
router.get('/new-article', ctrlPages.articleForm);
router.post('/new-article', ctrlPages.doAddArticle);

// Read
router.get('/article/:articleid', ctrlPages.articleInfo);

// Update
router.get('/article/:articleid/edit', ctrlPages.editArticleForm);
router.post('/article/:articleid/edit', ctrlPages.doEditArticle);

// Delete
router.delete('/article/:articleid/delete', ctrlPages.doDeleteArticle);

/* --- Review Routes --- */
// Route to display the review form
router.get('/article/:articleid/reviews', ctrlReviews.addReview);
// Route to handle the form submission
router.post('/article/:articleid/reviews', ctrlReviews.doAddReview);

module.exports = router;