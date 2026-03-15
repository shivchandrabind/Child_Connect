

// src/controllers/task.controller.js
const Task = require("../models/task.model");
const Child = require("../models/child.model");
const ProctorLog = require("../models/proctorLog.model");

console.log("🔧 Task controller loaded");

// ✅ MOCK AI QUESTIONS (Class 5 Level)
const generateQuestions = async (subject, age, numQuestions = 3) => {
  const mockQuestions = {
    "Math": [
      { question: "What is 2 + 3?", options: ["4", "5", "6", "7"], correctAnswer: 1, explanation: "2 + 3 = 5" },
      { question: "What is 10 × 4?", options: ["20", "30", "40", "50"], correctAnswer: 2, explanation: "10 × 4 = 40" },
      { question: "What is 25 − 10?", options: ["10", "15", "20", "5"], correctAnswer: 1, explanation: "25 − 10 = 15" },
      { question: "Which is an even number?", options: ["3", "5", "7", "8"], correctAnswer: 3, explanation: "8 is even" },
      { question: "How many sides does a square have?", options: ["3", "4", "5", "6"], correctAnswer: 1, explanation: "Square has 4 sides" },
      { question: "What is 6 × 6?", options: ["30", "36", "42", "48"], correctAnswer: 1, explanation: "6 × 6 = 36" },
      { question: "What comes after 99?", options: ["100", "101", "98", "90"], correctAnswer: 0, explanation: "99 + 1 = 100" },
      { question: "Which number is smallest?", options: ["5", "10", "2", "8"], correctAnswer: 2, explanation: "2 is smallest" },
      { question: "How many minutes in 1 hour?", options: ["30", "45", "60", "90"], correctAnswer: 2, explanation: "1 hour = 60 minutes" },
      { question: "What is half of 20?", options: ["5", "10", "15", "20"], correctAnswer: 1, explanation: "Half of 20 is 10" }
    ],                                     

    "Science": [
      { question: "Which organ helps us breathe?", options: ["Heart", "Lungs", "Brain", "Stomach"], correctAnswer: 1, explanation: "Lungs help us breathe" },
      { question: "Which planet do we live on?", options: ["Mars", "Venus", "Earth", "Jupiter"], correctAnswer: 2, explanation: "We live on Earth" },
      { question: "What do plants need to make food?", options: ["Moonlight", "Sunlight", "Water only", "Soil only"], correctAnswer: 1, explanation: "Plants need sunlight" },
      { question: "Which animal is known as the king of jungle?", options: ["Tiger", "Lion", "Elephant", "Bear"], correctAnswer: 1, explanation: "Lion is king of jungle" },
      { question: "What is the boiling point of water?", options: ["50°C", "100°C", "150°C", "200°C"], correctAnswer: 1, explanation: "Water boils at 100°C" },
      { question: "Which part of plant is green?", options: ["Root", "Stem", "Leaf", "Flower"], correctAnswer: 2, explanation: "Leaves are green" },
      { question: "Which sense organ helps us see?", options: ["Ear", "Eye", "Nose", "Tongue"], correctAnswer: 1, explanation: "Eyes help us see" },
      { question: "Which gas do humans breathe in?", options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"], correctAnswer: 1, explanation: "Humans breathe oxygen" },
      { question: "What comes from clouds?", options: ["Smoke", "Rain", "Fire", "Wind"], correctAnswer: 1, explanation: "Rain comes from clouds" },
      { question: "Which object gives us  light at night?", options: ["Sun", "Moon", "Tree", "Fan"], correctAnswer: 1, explanation: "Moon gives light at night" }
    ],             

    "English": [
      { question: "Which is a noun?", options: ["Run", "Happy", "Boy", "Fast"], correctAnswer: 2, explanation: "Boy is a noun" },
      { question: "What is the plural of 'Cat'?", options: ["Cats", "Cates", "Caties", "Cat"], correctAnswer: 0, explanation: "Plural of Cat is Cats" },
      { question: "Choose the correct spelling:", options: ["Apel", "Aple", "Apple", "Aplle"], correctAnswer: 2, explanation: "Correct spelling is Apple" },
      { question: "Which word is an action word?", options: ["Jump", "Blue", "Tall", "Slow"], correctAnswer: 0, explanation: "Jump is an action word" },
      { question: "Fill in the blank: I ___ a book.", options: ["read", "reads", "reading", "reader"], correctAnswer: 0, explanation: "I read a book" },
      { question: "Which is a vowel?", options: ["B", "C", "A", "D"], correctAnswer: 2, explanation: "A is a vowel" },
      { question: "Opposite of 'Big'?", options: ["Large", "Small", "Tall", "Wide"], correctAnswer: 1, explanation: "Opposite of Big is Small" },
      { question: "Which sentence is correct?", options: ["He go school", "He goes school", "He goes to school", "He going school"], correctAnswer: 2, explanation: "Correct sentence is 'He goes to school'" },
      { question: "Which is a naming word?", options: ["Run", "Dog", "Quick", "Blue"], correctAnswer: 1, explanation: "Dog is a naming word" },
      { question: "What comes after 'B'?", options: ["A", "C", "D", "E"], correctAnswer: 1, explanation: "C comes after B" }
    ]
  };

  const questions = mockQuestions[subject] || mockQuestions.Math;
  return questions.slice(0, numQuestions);
};


// ================= 1. CREATE TASK =================
async function createAITask(req, res) {
  try {
    const { childEmail, subject, age, numQuestions } = req.body;

    const child = await Child.findOne({ email: childEmail });
    if (!child) return res.status(404).json({ message: "Child not found" });

    const questions = await generateQuestions(subject, age, numQuestions);

    const task = await Task.create({
      title: `${subject} Quiz`,
      subject,
      age,
      assignedTo: child._id,
      createdBy: req.user._id,
      aiQuestions: questions,
      totalQuestions: questions.length,
      status: "pending",
      childResponses: []
    });

    res.json({ message: "Task created", taskId: task._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Task creation failed" });
  }
}

// ================= 2. CHILD TASK LIST =================
async function getChildTasks(req, res) {
  try {
    if (req.role !== "child") {
      return res.status(403).json({ message: "Only students allowed" });
    }

    const tasks = await Task.find({
      assignedTo: req.user._id,
      status: { $ne: "submitted" }
    });

    res.json({ tasks });
  } catch {
    res.status(500).json({ message: "Failed to load tasks" });
  }
}

// ================= 3. SUBMIT ANSWER =================
async function submitAnswer(req, res) {
  try {
    const { taskId, questionIndex, selectedAnswer } = req.body;

    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ message: "Task not found" });

    const correctAnswer = task.aiQuestions[questionIndex].correctAnswer;
    const isCorrect = selectedAnswer === correctAnswer;

    task.childResponses.push({ questionIndex, selectedAnswer, isCorrect });
    task.status = "started";

    await task.save();

    res.json({ isCorrect });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Answer submit failed" });
  }
}

// ================= 4. SUBMIT TASK (MANUAL + AUTO) =================
async function submitTask(req, res) {
  try {
    const { taskId } = req.body;

    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ message: "Task not found" });

    if (task.status === "submitted") {
      return res.json({ message: "Already submitted" });
    }

    const score = task.childResponses.filter(r => r.isCorrect).length;

    task.score = score;
    task.status = "submitted";
    await task.save();

    // res.json({
    //   message: "Task submitted",
    //   score: `${score}/${task.totalQuestions}`
    // });







    res.json({
  message: "Task submitted",
  score: score,
  totalQuestions: task.totalQuestions
});


  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Submit failed" });
  }
}




// ================= 5. PARENT PERFORMANCE =================
async function getChildPerformance(req, res) {
  try {
    if (req.role !== "user") {
      return res.status(403).json({ message: "Parents only" });
    }

    const tasks = await Task.find({
      createdBy: req.user._id,
      status: "submitted"
    });

    const performances = await Promise.all(
      tasks.map(async (task) => {
        const child = await Child.findById(task.assignedTo);
        const proctorLog = await ProctorLog.findOne({ taskId: task._id });

        return {
          ...task.toObject(),
          assignedTo: child
            ? {
                _id: child._id,
                childName: child.childName,
                email: child.email
              }
            : null,
          proctorLog
        };
      })
    );

    res.json({ performances });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Performance load failed" });
  }
}






// ================= DELETE PERFORMANCE =================
async function deletePerformance(req, res) {

  try {

    const { id } = req.params;

    const deleted = await Task.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Record not found" });
    }

    res.json({ message: "Performance record deleted successfully" });

  } catch (err) {

    console.error(err);
    res.status(500).json({ message: "Delete failed" });

  }
}


// ================= DEDUCT CHILD COINS =================
async function deductCoins(req, res) {

  try {

    const { childId, coins } = req.body;

    const child = await Child.findById(childId);

    if (!child) {
      return res.status(404).json({ message: "Child not found" });
    }

    child.coins = Math.max(0, (child.coins || 0) - coins);

    await child.save();

    res.json({
      message: "Coins deducted",
      coins: child.coins
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      message: "Coin deduction failed"
    });

  }

}






// // ================= ADD COINS =================
// async function addCoins(req, res) {

//   try {

//     const childId = req.user._id;
//     const { coins } = req.body;

//     const child = await Child.findById(childId);

//     if (!child) {
//       return res.status(404).json({
//         message: "Child not found"
//       });
//     }

//     child.coins += coins;

//     await child.save();

//     res.json({
//       message: "Coins added successfully",
//       coins: child.coins
//     });

//   } catch (err) {

//     console.error(err);

//     res.status(500).json({
//       message: "Failed to add coins"
//     });

//   }

// }


// ================= ADD COINS =================
async function addCoins(req, res) {

  try {

    const childId = req.user._id;
    const { coins } = req.body;

    const child = await Child.findById(childId);

    if (!child) {
      return res.status(404).json({
        message: "Child not found"
      });
    }

    // ⭐ IMPORTANT
    child.coins = (child.coins || 0) + coins;

    await child.save();

    res.json({
      message: "Coins added successfully",
      coins: child.coins
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      message: "Failed to add coins"
    });

  }

}



module.exports = {
  createAITask,
  getChildTasks,
  submitAnswer,
  submitTask,
  getChildPerformance,
  deletePerformance,
  deductCoins,
  addCoins
};