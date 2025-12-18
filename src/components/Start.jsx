import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { collection, getDocs, doc, runTransaction } from 'firebase/firestore';
import { db, auth } from '../firebase';
import '../styles/Start.css';
import { onAuthStateChanged } from 'firebase/auth';

function Start() {
  const { subject, topic, difficulty } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [answerChecked, setAnswerChecked] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [user, setUser] = useState(null);
  const [quizFinished, setQuizFinished] = useState(false);
  const [dbUpdated, setDbUpdated] = useState(false);
  const [goToHome, setGoToHome] = useState(false);

  useEffect(() => {
    onAuthStateChanged(auth, (authUser) => {
      setUser(authUser);
    });
  }, []);

  useEffect(() => {
    async function fetchQuestions() {
      setLoading(true);
      setError(null);
      try {
        const q = collection(db, `chemistryQuestions/${topic}/${difficulty}`);
        const querySnapshot = await getDocs(q);
        const allQuestions = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          difficulty: difficulty,
        }));

        const shuffledQuestions = shuffleArray(getRandom(allQuestions, 10)).map(
          (question) => ({
            ...question,
            options: shuffleArray([...question.options]), // Shuffle options here
          })
        );
        setQuestions(shuffledQuestions);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }
    fetchQuestions();
  }, [subject, topic, difficulty]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setInterval(() => {
        setCountdown((prevCountdown) => prevCountdown - 1);
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [countdown]);

  function getRandom(arr, n) {
    let result = new Array(n);
    let len = arr.length;
    let taken = new Array(len);
    if (n > len) return arr;
    while (n--) {
      let x = Math.floor(Math.random() * len);
      result[n] = arr[x in taken ? taken[x] : x];
      taken[x] = --len in taken ? taken[len] : len;
    }
    return result;
  }

  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  if (countdown > 0) {
    return (
      <div className="start-page">
        <div className="start-container">
          <h2>Quiz Starting in {countdown}</h2>
        </div>
      </div>
    );
  }

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (questions.length === 0) return <div>No questions found.</div>;

  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerClick = (answer) => {
    if (showResults || answerChecked) return;
    setSelectedAnswer(answer);
    setAnswerChecked(true);

    if (answer === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestionIndex === questions.length - 1) {
        setQuizFinished(true);
      } else {
        setSelectedAnswer(null);
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setAnswerChecked(false);
      }
    }, 1000);
  };

  const handleFinishQuiz = async () => {
    if (user && !dbUpdated) {
      try {
        const userDocRef = doc(db, 'users', user.uid);
        await runTransaction(db, async (transaction) => {
          const userDoc = await transaction.get(userDocRef);
          if (userDoc.exists()) {
            const userData = userDoc.data();
            transaction.update(userDocRef, {
              totalQuestionsAttempted:
                userData.totalQuestionsAttempted + questions.length,
              totalCorrectAnswers: userData.totalCorrectAnswers + score,
              totalQuizzesTaken: userData.totalQuizzesTaken + 1,
            });
          }
        });
        console.log('Score updated successfully!');
        setDbUpdated(true);
      } catch (error) {
        console.error('Error updating score:', error);
      }
    }
    setShowResults(true);
    setQuizFinished(false);
    setGoToHome(true);
  };

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div className="start-page">
      <div className="start-container">
        <div className="question-number">
          Question: {currentQuestionIndex + 1} / {questions.length}
        </div>
        <h2>
          Quiz: {topic} ({subject}) - {difficulty}
        </h2>
        <p>{currentQuestion.questionText}</p>
        <ul className="options-list">
          {currentQuestion.options.map((option, index) => (
            <li
              key={index}
              className={`option-item ${
                answerChecked
                  ? option === currentQuestion.correctAnswer
                    ? 'correct'
                    : selectedAnswer === option &&
                      option !== currentQuestion.correctAnswer
                    ? 'incorrect'
                    : ''
                  : selectedAnswer === option
                  ? 'selected'
                  : ''
              }`}
              onClick={() => handleAnswerClick(option)}
            >
              {option}
            </li>
          ))}
        </ul>
        {quizFinished && (
          <div className="finish-quiz-box">
            <button onClick={handleFinishQuiz}>Finish Quiz</button>
          </div>
        )}
        {goToHome && (
          <div className="finish-quiz-box">
            <button onClick={handleGoHome}>Go to Home</button>
          </div>
        )}
        {showResults && <div className="final-score">Final Score: {score}</div>}
      </div>
    </div>
  );
}

export default Start;