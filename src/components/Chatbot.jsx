// src/components/Chatbot.jsx
import React, { useState } from 'react';
import '../styles/Chatbot.css';

function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const handleInputChange = (event) => {
    setInput(event.target.value);
  };

  const handleSendMessage = () => {
    if (input.trim() === '') return;

    const userMessage = { text: input, sender: 'user' };
    setMessages([...messages, userMessage]);

    const botResponse = getBotResponse(input);
    const botMessage = { text: botResponse, sender: 'bot' };
    setMessages([...messages, userMessage, botMessage]);

    setInput('');
  };

  const getBotResponse = (userInput) => {
    const lowerInput = userInput.toLowerCase();

    if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
      return 'Hello! How can I help you?';
    } else if (lowerInput.includes('study materials')) {
      return 'You can find study materials on the "Study Materials" page.';
    } else if (lowerInput.includes('quiz')) {
      return 'You can take quizzes on the "Quiz" page.';
    } else if (lowerInput.includes('scoreboard')) {
        return 'You can view the scoreboard on the "Scoreboard" page.';
    } else if (lowerInput.includes('contact')) {
        return 'You can contact us through the "Contact" page.';
    } else if (lowerInput.includes('about')) {
        return 'You can read about us through the "About Us" page.';
    } else {
      return "I'm sorry, I don't understand. Could you please rephrase your question?";
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-title">AI Chatbot</div> {/* Added title */}
      <div className="messages-container">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`message ${message.sender}`}
          >
            {message.text}
          </div>
        ))}
      </div>
      <div className="input-container">
        <input
          type="text"
          value={input}
          onChange={handleInputChange}
          placeholder="Type your message..."
        />
        <button onClick={handleSendMessage}>Send</button>
      </div>
    </div>
  );
}

export default Chatbot;