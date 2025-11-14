import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/quiz');
  };

  return (
    <div className="app-container">
      <div className="card text-center">
        <h1 className="mb-4">Bienvenue sur le Quiz</h1>
        <p className="mb-8">
          Testez vos connaissances avec 5 questions variées.<br />
          Êtes-vous prêt à relever le défi ?
        </p>
        <button className="btn btn-primary btn-large" onClick={handleStart}>
          Commencer
        </button>
      </div>
    </div>
  );
}

export default Home;
