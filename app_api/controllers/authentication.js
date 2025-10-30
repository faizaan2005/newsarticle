const mongoose = require('mongoose');
const User = mongoose.model('User');

/**
 * Handles new user registration.
 */
const register = (req, res) => {
    // Basic validation: check if all required fields are present
    if (!req.body.name || !req.body.email || !req.body.password) {
        return res.status(400).json({ "message": "All fields are required" });
    }

    // Create a new user instance
    const user = new User();
    user.name = req.body.name;
    user.email = req.body.email;

    // Use the setPassword method from the user model to hash the password
    user.setPassword(req.body.password);

    // Save the new user to the database
    user.save().then(() => {
        // If save is successful, generate a JWT token and send it back
        const token = user.generateJwt();
        res.status(200).json({ token });
    }).catch(err => {
        // If there's an error (e.g., duplicate email), send a 400 error
        res.status(400).json(err);
    });
};

/**
 * Handles user login.
 */
const login = (req, res) => {
    // Basic validation
    if (!req.body.email || !req.body.password) {
        return res.status(400).json({ "message": "All fields are required" });
    }

    // Find the user by their email address
    User.findOne({ email: req.body.email }).then(user => {
        // If no user is found, or if the password is not valid, send an authentication failed error
        if (!user || !user.validPassword(req.body.password)) {
            return res.status(401).json({ "message": "Authentication failed. Invalid credentials." });
        }
        
        // If authentication is successful, generate a JWT and send it back
        const token = user.generateJwt();
        res.status(200).json({ token });
    });
};

// Make the functions available to the router
module.exports = {
    register,
    login
};