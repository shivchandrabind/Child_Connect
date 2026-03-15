

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullName: {   // ✅ "user" instead of "fullName"
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    }
}, {
    timestamps: true   // ✅ automatically adds createdAt, updatedAt
});

const User = mongoose.model("User", userSchema);

module.exports = User;
