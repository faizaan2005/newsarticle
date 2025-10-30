const axios = require('axios');
const apiOptions = {
    server: 'http://localhost:3000'
};

// --- RENDER FUNCTIONS (Helper functions to keep code clean) ---

const renderHomepage = (req, res) => {
    res.render('index', { title: 'Home' });
};

const renderCategoriesPage = (req, res, responseBody) => {
    res.render('categories', {
        title: 'Categories',
        articles: responseBody,
        categoryList: ['Sports', 'Entertainment', 'News', 'Technology']
    });
};

const renderArticleInfoPage = (req, res, responseBody) => {
    res.render('article-info', {
        title: responseBody.title,
        article: responseBody
    });
};

const renderArticleForm = (req, res, responseBody) => {
    res.render('article-form', {
        title: responseBody ? `Edit: ${responseBody.title}` : 'Add New Article',
        article: responseBody || {},
        categoryList: ['Sports', 'Entertainment', 'News', 'Technology']
    });
};


// --- CONTROLLER FUNCTIONS (Exported functions used by the router) ---

const home = (req, res) => {
    renderHomepage(req, res);
};

const categories = (req, res) => {
    axios.get(`${apiOptions.server}/api/articles`)
        .then(response => renderCategoriesPage(req, res, response.data))
        .catch(() => renderCategoriesPage(req, res, [])); // Pass empty array on error
};

const articleInfo = (req, res) => {
    axios.get(`${apiOptions.server}/api/articles/${req.params.articleid}`)
        .then(response => renderArticleInfoPage(req, res, response.data));
};

const articleForm = (req, res) => {
    renderArticleForm(req, res, null); // Pass null for a new article
};

const editArticleForm = (req, res) => {
    axios.get(`${apiOptions.server}/api/articles/${req.params.articleid}`)
        .then(response => renderArticleForm(req, res, response.data));
};

const doAddArticle = (req, res) => {
    axios.post(`${apiOptions.server}/api/articles`, req.body)
        .then(() => res.redirect('/categories'));
};

const doEditArticle = (req, res) => {
    const articleid = req.params.articleid;
    axios.put(`${apiOptions.server}/api/articles/${articleid}`, req.body)
        .then(() => res.redirect(`/article/${articleid}`));
};

const doDeleteArticle = (req, res) => {
    const articleid = req.params.articleid;
    axios.delete(`${apiOptions.server}/api/articles/${articleid}`)
        .then(() => res.redirect('/categories'));
};

const about = (req, res) => {
    res.render('about', { title: 'About Us' });
};

const contact = (req, res) => {
    res.render('contact', { title: 'Contact Us' });
};


// This is the crucial part. All public functions must be listed here.
module.exports = {
    home,
    categories,
    articleInfo,
    articleForm,
    editArticleForm,
    doAddArticle,
    doEditArticle,
    doDeleteArticle,
    about,
    contact
};