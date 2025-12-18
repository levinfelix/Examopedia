import React, { useEffect, useState } from 'react';
import { db } from '../firebase.jsx';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import '../styles/Scoreboard.css';

function Scoreboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchTopUsers() {
      setLoading(true);
      try {
        const usersCollection = collection(db, 'users');
        const q = query(
          usersCollection,
          orderBy('totalCorrectAnswers', 'desc'),
          limit(10)
        );
        const querySnapshot = await getDocs(q);
        const usersData = querySnapshot.docs.map((doc) => doc.data());
        setUsers(usersData);
        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    }

    fetchTopUsers();
  }, []);

  if (loading) {
    return <div>Loading scoreboard...</div>;
  }

  if (error) {
    return <div>Error loading scoreboard: {error.message}</div>;
  }

  return (
    <div className="scoreboard-container">
      <div className="scoreboard-content">
        <h1>Scoreboard</h1>
        <table className="scoreboard-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Quiz Attempts</th>
              <th>Correct Attempts</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={index}>
                <td>{user.username}</td>
                <td>{user.totalQuizzesTaken}</td>
                <td>{user.totalCorrectAnswers}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Scoreboard;