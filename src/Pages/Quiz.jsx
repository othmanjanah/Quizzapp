import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import  questions  from '../Data/questions'
function Quiz() {
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const handleAnswerClick = (option) => {
    setSelectedAnswer(option);
  };

  const handleNext = () => {
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }

    if (isLastQuestion) {
      navigate('/result', {
        state: {
          score: selectedAnswer === currentQuestion.correctAnswer ? score + 1 : score,
          total: questions.length,
        },
      });
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer('');
    }
  };

  return (
    <div className="app-container">
      <div className="card card-large text-left">
        {/* Barre de progression */}
        <div className="progress-section">
          <div className="progress-text">
            <span>Question {currentQuestionIndex + 1}</span>
            <span> / {questions.length}</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
              }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <h2 className="mb-6">{currentQuestion.question}</h2>

        {/* Options */}
        <div className="options-container">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerClick(option)}
              className={`option-button ${
                selectedAnswer === option ? 'selected' : ''
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        {/* Bouton suivant */}
        <button
          onClick={handleNext}
          disabled={!selectedAnswer}
          className="btn btn-primary btn-large"
        >
          {isLastQuestion ? 'Voir le résultat' : 'Suivant'}
        </button>
      </div>
    </div>
  );
}

export default Quiz;
