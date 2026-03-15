


// src/routes/task.routes.js - FINAL STABLE VERSION
const express = require("express");
const router = express.Router();

// ================= IMPORT MODELS =================
const Task = require("../models/task.model");





const Child = require("../models/child.model");





const ProctorLog = require("../models/proctorLog.model");

// ================= AUTH =================
const { authMiddleware } = require("../middlewares/auth.middleware");
const { allowRole } = require("../middlewares/role.middleware");

// ================= CONTROLLER =================
const taskController = require("../controllers/task.controller");

console.log("✅ Task routes imports loaded");



const {
  addCoins
} = require("../controllers/task.controller");








// ===================================================
// ✅ NORMAL TASK ROUTES (UNCHANGED)
// ===================================================
router.post(
  "/ai-create",
  authMiddleware,
  allowRole("user"),
  taskController.createAITask
);

router.get(
  "/performance",
  authMiddleware,
  allowRole("user"),
  taskController.getChildPerformance
);

router.get(
  "/my-tasks",
  authMiddleware,
  allowRole("child"),
  taskController.getChildTasks
);

router.post(
  "/answer",
  authMiddleware,
  allowRole("child"),
  taskController.submitAnswer
);

router.post(
  "/submit",
  authMiddleware,
  allowRole("child"),
  taskController.submitTask
);

// ===================================================
// 🔥 START TASK + START PYTHON CHEATING DETECTION
// ===================================================
router.post("/start", authMiddleware, allowRole("child"), async (req, res) => {
  try {
    const { taskId } = req.body;
    if (!taskId) {
      return res.status(400).json({ message: "taskId missing" });
    }

    // ✅ Node 18+ built-in fetch
    await fetch("http://127.0.0.1:8000/start-exam", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ taskId })
    });

    res.json({ message: "Task & cheating detection started" });
  } catch (err) {
    console.error("❌ Start task error:", err);
    res.status(500).json({ message: "Failed to start task" });
  }
});

// ===================================================
// 🔥 CHECK CHEATING STATUS (STUDENT POLLING ONLY)
// ===================================================

router.get("/status", authMiddleware, allowRole("child"), async (req, res) => {
  try {
    // ✅ sirf CURRENT RUNNING TASK dekho
    const task = await Task.findOne({
      assignedTo: req.user._id,
      status: { $in: ["started"] }   // 🔥 KEY FIX
    });

    // agar koi running task hi nahi hai
    if (!task) {
      return res.json({ terminated: false });
    }

    // agar task abhi bhi started hai → exam chalu
    return res.json({ terminated: false });

  } catch (err) {
    console.error("STATUS ERROR", err);
    return res.json({ terminated: false });
  }
});

router.post(
  "/deduct-coins",
  authMiddleware,
  allowRole("user"),
  taskController.deductCoins
);

router.delete(
  "/delete-performance/:id",
  authMiddleware,
  allowRole("user"),
  taskController.deletePerformance
);

router.post("/add-coins", authMiddleware, addCoins);


// ===================================================
// 🔥 RECEIVE CHEATING LOG FROM PYTHON (FINAL FIX)
// ===================================================
router.post("/proctor/log", async (req, res) => {
  try {
    const { taskId, reason, warnings } = req.body;

    if (!taskId) {
      return res.status(400).json({ message: "taskId missing" });
    }

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // ✅ SAVE / UPDATE PROCTOR LOG (EVERY WARNING)
    await ProctorLog.findOneAndUpdate(
      { taskId },
      {
        taskId,
        reason,
        warnings,
        screenshot: req.file?.path || null
      },
      { upsert: true, new: true }
    );

    // ❌ DO NOT TERMINATE BEFORE 5 WARNINGS
    if (warnings < 5) {
      return res.json({ message: "Warning recorded" });
    }

    // ✅ AUTO SUBMIT ONLY ONCE (AFTER 5 WARNINGS)
    if (task.status !== "submitted") {
      const score = task.childResponses
        ? task.childResponses.filter((r) => r.isCorrect).length
        : 0;

      task.score = score;
      task.status = "submitted";
      await task.save();

      console.log("✅ Task auto-submitted due to cheating:", taskId);
    }

    res.json({ message: "Task auto-submitted due to cheating" });
  } catch (err) {
    console.error("❌ Proctor log error:", err);
    res.status(500).json({ message: "Cheating log failed" });
  }
});




// router.post("/submit", authMiddleware, allowRole("child"), async (req, res) => {
//   const { taskId } = req.body;

//   const task = await Task.findById(taskId);
//   if (!task) return res.status(404).json({ message: "Task not found" });

//   if (task.status !== "submitted") {
//     task.score = task.childResponses.filter(r => r.isCorrect).length;
//     task.status = "submitted";
//     await task.save();
//   }

//   // 🔥 STOP PYTHON CAMERA
//   fetch("http://127.0.0.1:8000/stop-exam", { method: "POST" });

//   res.json({ message: "Task submitted" });
// });



router.post("/submit", authMiddleware, allowRole("child"), async (req, res) => {
  try {
    const { taskId } = req.body;

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (task.status !== "submitted") {
      task.score = task.childResponses.filter(r => r.isCorrect).length;
      task.status = "submitted";
      await task.save();
    }

    // 🔥 CAMERA FORCE STOP (BACKEND → PYTHON)
    fetch("http://127.0.0.1:8000/stop-exam", {
      method: "POST"
    }).catch(err => {
      console.error("Python stop-exam failed:", err.message);
    });

    res.json({ message: "Task submitted & camera stopped" });

  } catch (err) {
    console.error("Submit error:", err);
    res.status(500).json({ message: "Submit failed" });
  }
});


console.log("🚀 Task routes loaded successfully");














// ================= GET CHILD DATA =================
router.get("/child/me", authMiddleware, allowRole("child"), async (req, res) => {

  try {

    const child = await Child.findById(req.user._id);

    if (!child) {
      return res.status(404).json({
        message: "Child not found"
      });
    }

    res.json({
      coins: child.coins,
      childName: child.childName,
      email: child.email
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      message: "Failed to fetch child data"
    });

  }

});










module.exports = router;










