// src/services/ai.service.js - MOCK AI (No OpenAI needed!)
async function generateQuestions(subject, age, numQuestions = 5) {
  // ✅ Dummy questions for testing
  const mockQuestions = {
    "Math": [
      { question: "What is 2+2?", options: ["3", "4", "5", "6"], correctAnswer: 1, explanation: "2+2=4" },
      { question: "What is 10*5?", options: ["40", "50", "60", "70"], correctAnswer: 1, explanation: "10*5=50" }
    ],
    "Science": [
      { question: "Water boils at?", options: ["50°C", "100°C", "150°C", "200°C"], correctAnswer: 1, explanation: "Water boils at 100°C" },
      { question: "Earth revolves around?", options: ["Moon", "Sun", "Mars", "Jupiter"], correctAnswer: 1, explanation: "Earth revolves around Sun" }
    ],
    "English": [
      { question: "Synonym of Happy?", options: ["Sad", "Joyful", "Angry", "Tired"], correctAnswer: 1, explanation: "Joyful = Happy" },
      { question: "Plural of Book?", options: ["Books", "Bookes", "Book", "Bookz"], correctAnswer: 0, explanation: "Books (plural)" }
    ]
  };

  // Return mock questions based on subject
  const subjectQuestions = mockQuestions[subject] || mockQuestions.Math;
  return subjectQuestions.slice(0, numQuestions);
}

module.exports = { generateQuestions };
