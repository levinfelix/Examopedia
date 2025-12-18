// src/components/Quiz.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Quiz.css'; // Rename Subject.css to Quiz.css

function Quiz() {
  const navigate = useNavigate();

  const handleSubjectClick = (subject) => {
    navigate(`/quiz/${subject}`);
  };

  return (
    <div className="quiz-page"> {/* Rename subject-page to quiz-page */}
      <div className="quiz-content"> {/* Rename subject-content to quiz-content */}
        <h2>Select a Subject</h2>
        <div className="subject-stack">
          <button className="subject-item physics" onClick={() => handleSubjectClick('Physics')}>Physics</button>
          <button className="subject-item chemistry" onClick={() => handleSubjectClick('Chemistry')}>Chemistry</button>
          <button className="subject-item biology" onClick={() => handleSubjectClick('Biology')}>Biology</button>
        </div>
      </div>
    </div>
  );
}

export default Quiz;