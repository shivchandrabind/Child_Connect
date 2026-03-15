const mongoose = require("mongoose");

const proctorLogSchema = new mongoose.Schema({
  taskId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "task"
  },
  reason: String,
  warnings: Number,
  screenshot: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("proctorLog", proctorLogSchema);
