// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Scoreboard from './pages/Scoreboard';
import Quiz from './components/Quiz';
import Topic from './components/Topic';
import Start from './components/Start';
import Difficulty from './components/Difficulty';
import Hero from './pages/Hero';
import AboutUs from './pages/AboutUs';
import Login from './components/Login';
import Signup from './components/Signup';
import Contact from './pages/Contact';
import PrivateRoute from './components/PrivateRoute';
import StudyMaterials from './pages/StudyMaterials';
import './styles/App.css';
import { AuthProvider } from './components/AuthContext';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/scoreboard" element={<PrivateRoute><Scoreboard /></PrivateRoute>} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/quiz" element={<PrivateRoute><Quiz /></PrivateRoute>} />
          <Route path="/quiz/:subject" element={<PrivateRoute><Topic /></PrivateRoute>} />
          <Route path="/quiz/:subject/:topic" element={<PrivateRoute><Difficulty /></PrivateRoute>} />
          <Route path="/quiz/:subject/:topic/:difficulty" element={<PrivateRoute><Start /></PrivateRoute>} />
          <Route path="/studymaterials" element={<StudyMaterials />} />
        </Routes>
        <Footer />
      </AuthProvider>
    </Router>
  );
}

export default App;