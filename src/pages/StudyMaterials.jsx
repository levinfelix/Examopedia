import React, { useState, useEffect } from 'react';
import '../styles/StudyMaterials.css';

function StudyMaterials() {
  const [books, setBooks] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('All');

  useEffect(() => {
    async function fetchBooks() {
      try {
        const response = await fetch('/pdf/metadata.json');
        const data = await response.json();

        const allBooks = data.map((book) => ({
          ...book,
          downloadURL: `/pdf/${book.file}`,
          fileType: 'pdf',
        }));

        setBooks(allBooks);
      } catch (error) {
        console.error('Error fetching metadata:', error);
      }
    }

    fetchBooks();
  }, []);

  const handleBookClick = (book) => {
    window.open(book.downloadURL, '_blank'); // Open in new tab
  };



  const subjectChange = (event) => {
    setSelectedSubject(event.target.value);
  };

  const filteredBooks = selectedSubject === 'All'
    ? books
    : books.filter(book => book.subject === selectedSubject);

  return (
    <div className="study-materials-container">
      <h2>Availavle Study Materials</h2>
      <select
        onChange={subjectChange}
        value={selectedSubject}
        className="subject-selection"
      >
        <option value="All">All</option>
        <option value="Physics">Physics</option>
        <option value="Chemistry">Chemistry</option>
        <option value="Biology">Biology</option>
        <option value="PyQp">PyQp</option>
      </select>
      <div className="book-selection">
        {filteredBooks.map((book) => (
          <button
            key={book.id}
            className="book-button"
            onClick={() => handleBookClick(book)} // Directly opens in new tab
          >
            {book.title}
          </button>
        ))}
      </div>
    </div>
  );
}

export default StudyMaterials;