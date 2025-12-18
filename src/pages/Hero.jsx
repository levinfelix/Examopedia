import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Chatbot from '../components/Chatbot';
import '../styles/Hero.css';

function Hero() {
  const navigate = useNavigate();
  const [statsInView, setStatsInView] = useState(false);
  const statsRef = useRef(null);
  const [showFirstSet, setShowFirstSet] = useState(true);

  const testimonials = [
    { text: "This platform has been a game-changer for my exam prep!", author: "Kinza Arbain" },
    { text: "The quizzes and papers are exactly what I needed.", author: "Astrid" },
    { text: "Highly recommend for any student aiming for top scores.", author: "Maria Soy" },
    { text: "I've seen a significant improvement in my grades.", author: "Lia Felix" },
    { text: "The resources here are invaluable!", author: "Ananya Thachil" },
    { text: "Easy to use and incredibly helpful.", author: "Alice Thomas" },
  ];

  useEffect(() => {
    const currentStatsRef = statsRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (currentStatsRef) {
      observer.observe(currentStatsRef);
    }

    return () => {
      if (currentStatsRef) {
        observer.unobserve(currentStatsRef);
      }
    };
  }, []);

  useEffect(() => {
    if (statsInView) {
      const animate = (target, duration, elementId) => {
        let start = 0;
        const increment = Math.ceil(target / (duration / 10));
        let timer = setInterval(() => {
          start += increment;
          if (start >= target) {
            clearInterval(timer);
            start = target;
          }
          const element = document.getElementById(elementId);
          if (element) {
            element.textContent = start + "+";
          }
        }, 10);
      };

      setTimeout(() => {
        animate(300, 2000, 'questions-count');
        animate(15, 2000, 'book-count');
        animate(35, 2000, 'papers-count');
      }, 0);
    }
  }, [statsInView]);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowFirstSet(prev => !prev);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleGetStarted = () => {
    navigate('/login');
  };

  const handleStudyMaterial = () => {
    navigate('/StudyMaterials');
  };

  const handleStartQuiz = () => {
    navigate('/Quiz');
  };
  const firstSet = testimonials.slice(0, 3);
  const secondSet = testimonials.slice(3, 6);

  return (
    <div className="hero-container">
      <div className="hero-content-box">
        <div className="hero-content">
          <h1>Practice for Success</h1>
          <p>Ace your exams with our extensive library of quizzes and previous year papers. Sharpen your skills, identify your weaknesses, and build confidence. Our platform offers a wealth of resources to help you master key concepts and achieve top scores. Dive into targeted practice and exam simulations to ensure you're fully prepared.</p>
          <div className="hero-buttons">
            <button className="get-started" onClick={handleGetStarted}>Get Started</button>
            <button className="view-papers" onClick={handleStudyMaterial}>View Study Materials</button>
            <button className="start-quiz" onClick={handleStartQuiz}>Start a Quiz</button>
          </div>
        </div>
      </div>
      <div ref={statsRef} className="hero-stats">
        <h2>Our Progress</h2>
        <div className="stats-container">
          <div className="stat">
            <span id="questions-count" className="stat-number">0+</span>
            <span className="stat-label">Questions</span>
          </div>
          <div className="stat">
            <span id="book-count" className="stat-number">0+</span>
            <span className="stat-label">Study Materials</span>
          </div>
          <div className="stat">
            <span id="papers-count" className="stat-number">0+</span>
            <span className="stat-label">Previous Year Papers</span>
          </div>
        </div>
      </div>
      <div className="testimonials-container">
        <h2>What Our Users Say</h2>
        <div className="testimonials">
          {showFirstSet
            ? firstSet.map((testimonial, index) => (
                <div key={index} className="testimonial">
                  <p className="testimonial-text">"{testimonial.text}"</p>
                  <p className="testimonial-author">- {testimonial.author}</p>
                </div>
              ))
            : secondSet.map((testimonial, index) => (
                <div key={index} className="testimonial">
                  <p className="testimonial-text">"{testimonial.text}"</p>
                  <p className="testimonial-author">- {testimonial.author}</p>
                </div>
              ))}
        </div>
      </div>
      <Chatbot />
    </div>
  );
}

export default Hero;