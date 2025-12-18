import { useEffect, useState } from 'react';
import '../styles/StudyMaterials.css';

const S3 = "https://examopedia-study-materials.s3.amazonaws.com";

export default function StudyMaterials() {
  const [books, setBooks] = useState([]);
  const [subject, setSubject] = useState("All");

  useEffect(() => {
    fetch("/metadata.json")
      .then(r => r.json())
      .then(setBooks)
      .catch(console.error);
  }, []);

  const list =
    subject === "All" ? books : books.filter(b => b.subject === subject);

  const open = ({ file }) => {
    const [dir, name] = file.split('/');
    window.open(`${S3}/pdf/${dir}/${encodeURIComponent(name)}`, "_blank");
  };

  return (
    <div className="study-materials-container">
      <h2>Study Materials</h2>

      <select
        className="subject-selection"
        value={subject}
        onChange={e => setSubject(e.target.value)}
      >
        {["All", "Physics", "Chemistry", "Biology", "PyQp"].map(s =>
          <option key={s} value={s}>{s}</option>
        )}
      </select>

      <div className="book-selection">
        {!list.length && <p>No study materials available.</p>}

        {list.map(b =>
          <button
            key={b.id}
            className="book-button"
            onClick={() => open(b)}
          >
            {b.title}
          </button>
        )}
      </div>
    </div>
  );
}
