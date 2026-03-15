const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  subject: String,
  age: Number,
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "child"
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user"                           
  },
  status: {
    type: String,
    enum: ["pending", "started", "completed", "submitted"],
    default: "pending"
  },
  // ✅ AI Generated Content
  aiQuestions: [{
    question: String,
    options: [String],
    correctAnswer: Number, // 0,1,2,3 for A,B,C,D
    explanation: String
  }],
  childResponses: [{
    questionIndex: Number,
    selectedAnswer: Number,
    isCorrect: Boolean
  }],
  score: { type: Number, default: 0 },
  totalQuestions: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("task", taskSchema);
