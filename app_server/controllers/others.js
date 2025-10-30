/**
 * Renders the 'About' page with a title and content.
 * This function is called when a user navigates to the /about route.
 */
const about = (req, res) => {
    res.render('generic-text', {
        title: 'About News Digest',
        content: 'News Digest is a modern platform for sharing and reading insightful articles from around the world. Our mission is to provide a clean, user-friendly interface for content creators and readers alike.'
    });
};

// Make the 'about' function available to be used by the router
module.exports = {
    about
};