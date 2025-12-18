// src/components/Difficulty.jsx
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import '../styles/Difficulty.css';

function Difficulty() {
  const navigate = useNavigate();
  const { subject, topic } = useParams();

  const handleDifficultyClick = (difficulty) => {
    navigate(`/quiz/${subject}/${topic}/${difficulty}`);
  };

  return (
    <div className="difficulty-page">
      <div className="difficulty-container">
        <h2>Select Difficulty</h2>
        <div className="difficulty-stack">
          <button className="difficulty-item easy" onClick={() => handleDifficultyClick('easy')}>Easy</button>
          <button className="difficulty-item medium" onClick={() => handleDifficultyClick('medium')}>Medium</button>
          <button className="difficulty-item hard" onClick={() => handleDifficultyClick('hard')}>Hard</button>
          <button className="difficulty-item mix" onClick={() => handleDifficultyClick('mix')}>Mix</button>
        </div>
      </div>
    </div>
  );
}

export default Difficulty;