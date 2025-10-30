const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    hash: { type: String, required: true } // We will store the hashed password here
});

// Method to set a password (hashes it before saving)
userSchema.methods.setPassword = function(password) {
    this.hash = bcrypt.hashSync(password, 10);
};

// Method to check if a submitted password is valid
userSchema.methods.validPassword = function(password) {
    return bcrypt.compareSync(password, this.hash);
};

// Method to generate a JSON Web Token (JWT) for the session
userSchema.methods.generateJwt = function() {
    const expiry = new Date();
    expiry.setDate(expiry.getDate() + 7); // Token expires in 7 days

    return jwt.sign({
        _id: this._id,
        email: this.email,
        name: this.name,
        exp: parseInt(expiry.getTime() / 1000, 10),
    }, process.env.JWT_SECRET); // You will add this secret to your .env file
};

mongoose.model('User', userSchema);