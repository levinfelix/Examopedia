// src/pages/AboutUs.jsx
import React from 'react';
import '../styles/AboutUs.css'; // Create this CSS file

function AboutUs() {
  return (
    <div className="about-us-page">
      <div className="about-us-content">
        <h1>About Us</h1>
        <p>
          We're a group of students just like you, passionate about learning and helping others succeed. We understand the challenges of preparing for exams and mastering new subjects, and we wanted to create a platform that makes studying more accessible and effective.
          Our mission is to provide high-quality resources, including practice quizzes and previous year papers, to empower students to achieve their academic goals. We believe that learning should be collaborative and supportive, and we're committed to building a community where students can learn from each other.
          Whether you're preparing for a crucial exam or simply looking to expand your knowledge, we're here to support you on your learning journey. Join us and let's learn together!
        </p>
      </div>
    </div>
  );
}

export default AboutUs;