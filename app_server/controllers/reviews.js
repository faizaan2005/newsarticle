// File: app_server/controllers/reviews.js

const axios = require('axios');
const apiOptions = {
    server: 'http://localhost:3000'
};

/**
 * @desc    Renders the review form page
 */
const addReview = (req, res) => {
    const path = `/api/articles/${req.params.articleid}`;
    axios.get(`${apiOptions.server}${path}`)
        .then(response => {
            res.render('article-review-form', {
                title: `Review: ${response.data.title}`,
                article: response.data
            });
        })
        .catch(error => res.redirect('/'));
};

/**
 * @desc    Handles the submission of the new review form
 */
const doAddReview = (req, res) => {
    const articleid = req.params.articleid;
    const path = `/api/articles/${articleid}/reviews`;
    const postData = {
        reviewer: req.body.name,
        rating: parseInt(req.body.rating, 10),
        comment: req.body.comment
    };

    axios.post(`${apiOptions.server}${path}`, postData)
        .then(() => res.redirect(`/article/${articleid}`));
};

module.exports = {
    addReview,
    doAddReview
};