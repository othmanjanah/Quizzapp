import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const { score, total } = location.state || { score: 0, total: 0 };

  useEffect(() => {
    if (!location.state) {
      navigate('/');
    }
  }, [location.state, navigate]);

  const percentage = Math.round((score / total) * 100);

  const getMessage = () => {
    if (percentage === 100) return 'Parfait !';
    if (percentage >= 80) return 'Excellent !';
    if (percentage >= 60) return 'Bien joué !';
    if (percentage >= 40) return 'Pas mal !';
    return 'Continuez à vous entraîner !';
  };

  const handleRestart = () => {
    navigate('/');
  };

  return (
    <div className="app-container">
      <div className="card text-center">
        <div className="emoji-circle">
          {percentage === 100 ? '🏆' : percentage >= 60 ? '🎉' : '📚'}
        </div>
        <h1 className="mb-6">{getMessage()}</h1>

        <div className="score-box">
          <p>Votre score</p>
          <div className="score-number">
            <span>{score}</span>
            <span className="total">/ {total}</span>
          </div>
          <p className="score-percentage">{percentage}%</p>
        </div>

        <p className="mb-8">
          Vous avez répondu correctement à {score} question{score > 1 ? 's' : ''} sur {total}.
        </p>

        <button onClick={handleRestart} className="btn btn-primary btn-large">
          Recommencer
        </button>
      </div>
    </div>
  );
}

export default Result;
