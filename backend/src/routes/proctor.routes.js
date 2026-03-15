


const express = require("express");
const multer = require("multer");
const Task = require("../models/task.model");
const ProctorLog = require("../models/proctorLog.model");

const router = express.Router();

// ================= MULTER SETUP =================
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// ================= CHEATING LOG + AUTO SUBMIT =================
// router.post("/log", upload.single("image"), async (req, res) => {
//   try {
//     const { taskId, reason, warnings } = req.body;

//     if (!taskId) {
//       return res.status(400).json({ message: "taskId missing" });
//     }

//     // 1️⃣ SAVE CHEATING LOG
//     const proctorLog = await ProctorLog.create({
//       taskId,
//       reason,
//       warnings,
//       screenshot: req.file?.path
//     });

//     // 2️⃣ FIND TASK
//     const task = await Task.findById(taskId);

//     if (!task) {
//       return res.status(404).json({ message: "Task not found" });
//     }

//     // 3️⃣ AUTO SUBMIT TASK (🔥 MAIN FIX)
//     if (task.status !== "submitted") {
//       const score = task.childResponses
//         ? task.childResponses.filter(r => r.isCorrect).length
//         : 0;

//       task.score = score;              // ✅ even 0 is allowed
//       task.status = "submitted";       // ✅ force submit
//       await task.save();

//       console.log("✅ Task auto-submitted due to cheating");
//     }

//     res.json({
//       message: "Cheating logged & task auto-submitted",
//       proctorLog
//     });
//   } catch (err) {
//     console.error("❌ Proctor log error:", err);
//     res.status(500).json({ message: "Auto submit failed" });
//   }
// });


router.post("/log", upload.single("image"), async (req, res) => {
  try {
    const { taskId, reason, warnings } = req.body;

    if (!taskId) {
      return res.status(400).json({ message: "taskId missing" });
    }

    // 🔥 1️⃣ BELOW 5 WARNINGS = ONLY SAVE WARNING (NO CHEATING)
    if (warnings < 5) {
      return res.json({
        message: "Warning recorded (no cheating yet)"
      });
    }

    // 🔥 2️⃣ FIND TASK (CHEATING CONFIRMED)
    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // 🔥 3️⃣ SAVE CHEATING LOG (ONLY ON REAL CHEATING)
    const proctorLog = await ProctorLog.create({
      taskId,
      reason,
      warnings,
      screenshot: req.file?.path || null
    });

    // 🔥 4️⃣ AUTO SUBMIT TASK (ONLY ONCE)
    if (task.status !== "submitted") {
      const score = task.childResponses
        ? task.childResponses.filter(r => r.isCorrect).length
        : 0;

      task.score = score;
      task.status = "submitted";
      await task.save();

      console.log("✅ Task auto-submitted due to cheating:", taskId);
    }

    res.json({
      message: "Cheating detected – task auto-submitted",
      proctorLog
    });

  } catch (err) {
    console.error("❌ Proctor log error:", err);
    res.status(500).json({ message: "Cheating log failed" });
  }
});








module.exports = router;
