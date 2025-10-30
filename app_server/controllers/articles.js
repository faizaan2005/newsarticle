const axios = require("axios");
const apiUrl = "http://localhost:3000/api/articles";

const articleList = (req, res) => {
    axios.get(apiUrl).then(response => {
        res.render("articles-list", {
            title: "News Digest - All Articles",
            pageHeader: { title: "News Digest", strapline: "Timely articles on what matters." },
            articles: response.data,
            categories: ['Sports', 'Entertainment', 'News', 'Technology']
        });
    });
};

const articleInfo = (req, res) => {
    axios.get(`${apiUrl}/${req.params.articleid}`).then(response => {
        res.render("article-info", {
            title: response.data.title,
            article: response.data
        });
    });
};

const articleReviews = (req, res) => {
    axios.get(`${apiUrl}/${req.params.articleid}`).then(response => {
        res.render("article-reviews", {
            title: `Reviews for ${response.data.title}`,
            article: response.data
        });
    });
};

const articleForm = (req, res) => res.render("article-form", { title: "Add New Article", article: {} });

const doAddArticle = (req, res) => axios.post(apiUrl, req.body).then(() => res.redirect("/"));

const editArticleForm = (req, res) => {
    axios.get(`${apiUrl}/${req.params.articleid}`).then(response => {
        res.render("article-form", {
            title: `Edit: ${response.data.title}`,
            article: response.data
        });
    });
};

const doEditArticle = (req, res) => {
    const articleid = req.params.articleid;
    axios.put(`${apiUrl}/${articleid}`, req.body)
        .then(() => {
            res.redirect(`/article/${articleid}`);
        });
};

const doDeleteArticle = (req, res) => axios.delete(`${apiUrl}/${req.params.articleid}`).then(() => res.redirect("/"));

const doAddReview = (req, res) => {
    const articleid = req.params.articleid;
    axios.post(`${apiUrl}/${articleid}/reviews`, req.body)
         .then(() => {
            res.redirect(`/article/${articleid}/reviews`);
         });
};

// [THIS IS THE CORRECTED PART]
// All functions must be listed here to be usable by the router.
module.exports = {
    articleList,
    articleInfo,
    articleReviews,
    articleForm,
    doAddArticle,
    editArticleForm,
    doEditArticle,
    doDeleteArticle,
    doAddReview
};