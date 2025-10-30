const mongoose = require('mongoose');
const Article = mongoose.model('Article');

/**
 * Handles the creation of a new review for a specific article.
 */
const reviewsCreate = (req, res) => {
    const articleid = req.params.articleid;
    if (!articleid) {
        return res.status(404).json({ "message": "Article not found" });
    }

    // Find the article by its ID and select only its reviews
    Article.findById(articleid).select('reviews').then(article => {
        if (!article) {
            return res.status(404).json({ "message": "Article not found" });
        }
        
        // Add the new review data (from the form) to the reviews array
        article.reviews.push({
            reviewer: req.body.reviewer,
            rating: req.body.rating,
            comment: req.body.comment
        });

        // Save the article with the new review
        article.save().then(savedArticle => {
            // Return just the review that was added
            const newReview = savedArticle.reviews.slice(-1).pop();
            res.status(201).json(newReview);
        }).catch(err => {
            res.status(400).json(err);
        });
    }).catch(err => {
        res.status(400).json(err);
    });
};

module.exports = {
    reviewsCreate
};