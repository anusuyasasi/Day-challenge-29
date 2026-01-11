import { useState } from "react";
import "./App.css";

const questions = [
  {
    question: "What is React?",
    options: [
      "A JavaScript library",
      "A database",
      "A programming language",
      "An operating system",
    ],
    answer: "A JavaScript library",
  },
  {
    question: "Which hook is used for state?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    answer: "useState",
  },
  {
    question: "React is mainly used for?",
    options: [
      "Backend development",
      "Database management",
      "Building user interfaces",
      "Machine learning",
    ],
    answer: "Building user interfaces",
  },
];

function App() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  const handleSelect = (option) => {
    if (selected) return;

    setSelected(option);
    if (option === questions[current].answer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    setSelected(null);
    setCurrent(current + 1);
  };

  return (
    <div className="container">
      <h1 className="title">🧠 React Quiz</h1>

      {current < questions.length ? (
        <>
          <h2 className="question">
            {current + 1}. {questions[current].question}
          </h2>

          <div className="options">
            {questions[current].options.map((option) => {
              let className = "option";

              if (selected) {
                if (option === questions[current].answer) {
                  className += " correct";
                } else if (option === selected) {
                  className += " wrong";
                }
              }

              return (
                <button
                  key={option}
                  className={className}
                  onClick={() => handleSelect(option)}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {selected && (
            <div className="result">
              {selected === questions[current].answer ? (
                <p className="right">✅ Correct Answer!</p>
              ) : (
                <p className="wrong-text">❌ Wrong Answer</p>
              )}

              <button className="next" onClick={nextQuestion}>
                Next Question →
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="final">
          <h2>🎉 Quiz Completed!</h2>
          <p>
            Your Score: <b>{score}</b> / {questions.length}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
