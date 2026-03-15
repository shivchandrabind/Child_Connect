const mongoose = require('mongoose');

const childSchema = new mongoose.Schema({
    childName: {  
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    coins: {
  type: Number,
  default: 0
},

 
    password: {
        type: String,
        required: true,
    }
}, {
    timestamps: true   
});

const child = mongoose.model("child", childSchema);

module.exports = child;
