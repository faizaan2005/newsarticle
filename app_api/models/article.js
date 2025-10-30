// File: app_api/models/article.js

const mongoose = require('mongoose');

// The review schema is "nested" inside the article schema.
const reviewSchema = new mongoose.Schema({
    reviewer: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    createdOn: { type: Date, default: Date.now }
});

const articleSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    category: { type: String, required: true, enum: ['Sports', 'Entertainment', 'Technology'] },
    content: { type: String, required: true },
    createdOn: { type: Date, default: Date.now },
    reviews: [reviewSchema] // An article can have an array of reviews.
});

// Compile the schema into a model, which we can use in our app.
mongoose.model('Article', articleSchema);