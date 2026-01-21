import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <main>
      <div className="card">
        <h1 className="gradient-text">React Setup</h1>
        <p className="subtitle">
          Welcome to your premium React project. Folders are organized and
          ready for development with a modern design system.
        </p>
        <button
          className="btn-primary"
          onClick={() => navigate('/dashboard')}
        >
          Open Task Dashboard
        </button>
      </div>
    </main>
  );
};

export default Home;
