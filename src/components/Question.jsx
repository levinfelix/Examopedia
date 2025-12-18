import React from "react";

const Question = ({ question, options, handleAnswer }) => {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold text-yellow-400">{question}</h2>
      <div className="mt-6">
        {options.map((option, index) => (
          <button
            key={index}
            className="block w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 my-2"
            onClick={() => handleAnswer(index)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Question;
