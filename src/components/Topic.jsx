// src/components/Topic.jsx
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import '../styles/Topic.css';

function Topic() {
  const { subject } = useParams();
  let topics = [];

  if (subject === 'Chemistry') {
    topics = ['Organic', 'Inorganic', 'Physical'];
  } else if (subject === 'Physics') {
    topics = ['Mechanics', 'Thermodynamics', 'Electrodynamics', 'Optics', 'Waves & Oscillations', 'Modern Physics'];
  } else if (subject === 'Biology') {
    topics = ['Genetics', 'Ecology', 'Cell Biology'];
  }

  return (
    <div className="topic-page">
      <div className="topic-container">
        <h2 className="topic-heading">Select a Topic for {subject}</h2>
        <ul className="topic-list">
          {topics.map((topic) => (
            <li key={topic}>
              <Link to={`/quiz/${subject}/${topic}`} className="topic-item-link">
                {topic}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Topic;