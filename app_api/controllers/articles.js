// File: app_api/controllers/articles.js
const mongoose = require('mongoose');
const Article = mongoose.model('Article');

const articlesList = (req, res) => Article.find().sort({ createdAt: 'desc' }).then(articles => res.status(200).json(articles));
const articlesReadOne = (req, res) => Article.findById(req.params.articleid).then(article => res.status(200).json(article));

const articlesCreate = (req, res) => {
    Article.create({
        title: req.body.title,
        author: req.body.author,
        category: req.body.category,
        content: req.body.content,
        tags: req.body.tags ? req.body.tags.split(',').map(tag => tag.trim()) : []
    }).then(article => res.status(201).json(article));
};

const articlesUpdateOne = (req, res) => {
    Article.findByIdAndUpdate(req.params.articleid, {
        title: req.body.title,
        author: req.body.author,
        category: req.body.category,
        content: req.body.content,
        tags: req.body.tags ? req.body.tags.split(',').map(tag => tag.trim()) : []
    }, { new: true }) // { new: true } returns the updated document
    .then(article => {
        if (!article) return res.status(404).json({ "message": "Article not found" });
        res.status(200).json(article);
    });
};

const articlesDeleteOne = (req, res) => Article.findByIdAndDelete(req.params.articleid).then(() => res.status(204).send());

module.exports = {
    articlesList,
    articlesCreate,
    articlesReadOne,
    articlesUpdateOne,
    articlesDeleteOne
};