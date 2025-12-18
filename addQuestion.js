// addQuestions.js
const { initializeApp } = require('firebase/app');
const { getFirestore, writeBatch, doc } = require('firebase/firestore');

// Replace with your Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAGzYgTv3bE66aFlNYW9cmyTT16mzoVXDk",
    authDomain: "examopedia-f1987.firebaseapp.com",
    projectId: "examopedia-f1987",
    storageBucket: "examopedia-f1987.firebasestorage.app",
    messagingSenderId: "745711233872",
    appId: "1:745711233872:web:56ec16d00dc0562cedda55",
    measurementId: "G-1CQZKXFGXQ"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const addChemistryQuestions = async (questions) => {
  const batch = writeBatch(db);

  questions.forEach((question) => {
    const docRef = doc(db, 'physicsQuestions/Mechanics/hard', question.id);
    batch.set(docRef, question);
  });

  try {
    await batch.commit();
    console.log('Batch write completed for chemistry questions.');
  } catch (error) {
    console.error('Error writing batch for chemistry questions: ', error);
  }
};

const chemistryQuestionsData = 
[
  {
    "id": "mechanics_hard_1",
    "questionText": "A particle moves under the influence of a central force given by F = -k/r^3. Derive the expression for the orbit of the particle.",
    "options": ["r = A/(1 + e cosθ)", "r = Aθ", "r = Ae^(-kθ)", "r = A cos(kθ)"],
    "correctAnswer": "r = A/(1 + e cosθ)",
    "topic": "Mechanics",
    "subtopic": "Central Forces"
  },
  {
    "id": "mechanics_hard_2",
    "questionText": "A rigid body is rotating about a fixed axis. Derive the expression for the kinetic energy of the rotating body in terms of its moment of inertia and angular velocity.",
    "options": ["KE = 1/2 Iω²", "KE = Iω", "KE = 1/2 Iω", "KE = Iω³"],
    "correctAnswer": "KE = 1/2 Iω²",
    "topic": "Mechanics",
    "subtopic": "Rotational Dynamics"
  },
  {
    "id": "mechanics_hard_3",
    "questionText": "A damped harmonic oscillator is subjected to an external periodic force. Derive the expression for the amplitude of the forced oscillations at resonance.",
    "options": ["A = F0/bω", "A = F0/mω²", "A = F0/k", "A = F0/√(k²-b²ω²)"],
    "correctAnswer": "A = F0/bω",
    "topic": "Mechanics",
    "subtopic": "Damped and Forced Oscillations"
  },
  {
    "id": "mechanics_hard_4",
    "questionText": "A satellite is moving in an elliptical orbit around the Earth. Derive the expression for the total energy of the satellite in terms of the semi-major axis and the gravitational constant.",
    "options": ["E = -GMm/2a", "E = -GMm/a", "E = GMm/2a", "E = GMm/a"],
    "correctAnswer": "E = -GMm/2a",
    "topic": "Mechanics",
    "subtopic": "Orbital Mechanics"
  },
  {
    "id": "mechanics_hard_5",
    "questionText": "A fluid is flowing through a pipe with varying cross-sectional area. Derive Bernoulli's equation for an incompressible fluid.",
    "options": ["P + 1/2 ρv² + ρgh = constant", "P + ρv² + ρgh = constant", "P + 1/2 ρv + ρgh = constant", "P + ρv + ρgh = constant"],
    "correctAnswer": "P + 1/2 ρv² + ρgh = constant",
    "topic": "Mechanics",
    "subtopic": "Fluid Dynamics"
  },
  {
    "id": "mechanics_hard_6",
    "questionText": "A particle is moving in a potential field given by V(x) = 1/2 kx². Derive the expression for the time period of oscillation of the particle.",
    "options": ["T = 2π√(m/k)", "T = 2π√(k/m)", "T = √(m/k)", "T = √(k/m)"],
    "correctAnswer": "T = 2π√(m/k)",
    "topic": "Mechanics",
    "subtopic": "Potential Energy and Oscillations"
  },
  {
    "id": "mechanics_hard_7",
    "questionText": "A system of particles is moving under the influence of external forces. Derive the expression for the conservation of angular momentum.",
    "options": ["dL/dt = τ", "dL/dt = F", "dL/dt = p", "dL/dt = E"],
    "correctAnswer": "dL/dt = τ",
    "topic": "Mechanics",
    "subtopic": "System of Particles"
  },
  {
    "id": "mechanics_hard_8",
    "questionText": "A solid sphere is rolling down an inclined plane without slipping. Derive the expression for the acceleration of the sphere.",
    "options": ["a = (5/7)g sinθ", "a = g sinθ", "a = (2/3)g sinθ", "a = (1/2)g sinθ"],
    "correctAnswer": "a = (5/7)g sinθ",
    "topic": "Mechanics",
    "subtopic": "Rolling Motion"
  },
  {
    "id": "mechanics_hard_9",
    "questionText": "A particle is moving in a resistive medium with a force proportional to its velocity. Derive the expression for the velocity of the particle as a function of time.",
    "options": ["v(t) = v0 e^(-bt/m)", "v(t) = v0 e^(bt/m)", "v(t) = v0 (1 - e^(-bt/m))", "v(t) = v0 (1 + e^(-bt/m))"],
    "correctAnswer": "v(t) = v0 e^(-bt/m)",
    "topic": "Mechanics",
    "subtopic": "Resistive Forces"
  },
  {
    "id": "mechanics_hard_10",
    "questionText": "Derive the expression for the moment of inertia of a thin rod about an axis perpendicular to its length and passing through its center.",
    "options": ["I = 1/12 mL²", "I = 1/3 mL²", "I = 1/2 mL²", "I = mL²"],
    "correctAnswer": "I = 1/12 mL²",
    "topic": "Mechanics",
    "subtopic": "Moment of Inertia"
  }
]
;

addChemistryQuestions(chemistryQuestionsData);