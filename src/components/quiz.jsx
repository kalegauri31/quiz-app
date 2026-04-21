import { useState } from "react";
import "./quiz.css";

const questions = [
  { question: "Capital of India?", options: ["Mumbai","Delhi","Pune","Chennai"], answer: "Delhi" },
  { question: "HTML stands for?", options: ["Hyper Text Markup Language","High Tech Modern Language","Hyper Tool Multi Language","None"], answer: "Hyper Text Markup Language" },
  { question: "CSS is used for?", options: ["Styling","Logic","Database","Server"], answer: "Styling" },
  { question: "JavaScript is?", options: ["Programming Language","Database","Server","Tool"], answer: "Programming Language" },
  { question: "React is developed by?", options: ["Google","Facebook","Microsoft","Amazon"], answer: "Facebook" },
  { question: "Which is frontend?", options: ["HTML","Node.js","MongoDB","Express"], answer: "HTML" },
  { question: "Which is backend?", options: ["CSS","React","Node.js","HTML"], answer: "Node.js" },
  { question: "Which is database?", options: ["MongoDB","HTML","CSS","JS"], answer: "MongoDB" },
  { question: "Which tag for image?", options: ["<img>","<pic>","<image>","<src>"], answer: "<img>" },
  { question: "JS variable keyword?", options: ["var","int","string","define"], answer: "var" },
  { question: "Which is OS?", options: ["Windows","HTML","CSS","JS"], answer: "Windows" },
  { question: "Which is browser?", options: ["Chrome","Linux","Windows","Node"], answer: "Chrome" },
  { question: "Which is styling?", options: ["CSS","JS","HTML","SQL"], answer: "CSS" },
  { question: "Which is library?", options: ["React","C","Java","Python"], answer: "React" },
  { question: "Which is server?", options: ["Node.js","HTML","CSS","JS"], answer: "Node.js" }
];

export default function Quiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (opt) => {
    setAnswers({ ...answers, [currentQ]: opt });
  };

  const next = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResult(true);
    }
  };

  const prev = () => {
    if (currentQ > 0) {
      setCurrentQ(currentQ - 1);
    }
  };

  const score = questions.reduce(
    (acc, q, i) => (answers[i] === q.answer ? acc + 1 : acc),
    0
  );

  const restart = () => {
    setCurrentQ(0);
    setAnswers({});
    setShowResult(false);
  };

  return (
    <div className="quiz-container">
      {showResult ? (
        <div className="quiz-card">
          <h2>Result</h2>
          <p>{score} / {questions.length}</p>
          <button className="btn" onClick={restart}>Restart</button>
        </div>
      ) : (
        <div className="quiz-card">
          <h2 className="question">
            {questions[currentQ].question}
          </h2>

          <div className="options">
            {questions[currentQ].options.map((opt, i) => (
              <button
                key={i}
                className={`option-btn ${
                  answers[currentQ] === opt ? "selected" : ""
                }`}
                onClick={() => handleSelect(opt)}
              >
                {opt}
              </button>
            ))}
          </div>

          <p className="progress">
            {currentQ + 1} / {questions.length}
          </p>

          <div className="nav">
            <button onClick={prev} disabled={currentQ === 0}>Prev</button>
            <button onClick={next}>
              {currentQ === questions.length - 1 ? "Submit" : "Next"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}