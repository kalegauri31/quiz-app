import { useState } from "react";

const questions = [
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "Delhi", "Pune", "Chennai"],
    answer: "Delhi",
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript",
  },
  {
    question: "Who is known as Father of Computer?",
    options: ["Charles Babbage", "Einstein", "Newton", "Tesla"],
    answer: "Charles Babbage",
  },
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyper Transfer Machine Language",
      "None",
    ],
    answer: "Hyper Text Markup Language",
  },
];

export default function Quiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[currentQ].answer) {
      setScore(score + 1);
    }

    const next = currentQ + 1;
    if (next < questions.length) {
      setCurrentQ(next);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQ(0);
    setScore(0);
    setShowResult(false);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md text-center">
      {showResult ? (
        <div>
          <h2 className="text-2xl font-bold mb-4">Result</h2>
          <p className="text-lg mb-4">
            You scored {score} out of {questions.length}
          </p>
          <button
            onClick={restartQuiz}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg"
          >
            Restart Quiz
          </button>
        </div>
      ) : (
        <div>
          <h2 className="text-xl font-semibold mb-4">
            {questions[currentQ].question}
          </h2>
          <div className="space-y-3">
            {questions[currentQ].options.map((opt, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(opt)}
                className="block w-full bg-gray-100 hover:bg-blue-400 hover:text-white p-2 rounded-lg"
              >
                {opt}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm">
            Question {currentQ + 1} / {questions.length}
          </p>
        </div>
      )}
    </div>
  );
}