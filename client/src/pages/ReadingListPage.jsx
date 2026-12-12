import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function ReadingListPage() {
  const { items, removeBook, clearList } = useReadingList();
  const [submittingId, setSubmittingId] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const navigate = useNavigate();

  const handleBorrow = async (book) => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login', { state: { from: { pathname: '/reading-list' } } });
      return;
    }

    setSubmittingId(book.id);
    setFeedback(null);

    try {
      const response = await fetch(`${API_URL}/borrow-requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ bookId: book.id }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Could not submit borrow request');
      }

      removeBook(book.id);
      setFeedback({
        type: 'success',
        text: `Borrow request submitted for "${book.title}".`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Failed to submit borrow request.',
      });
    } finally {
      setSubmittingId(null);
    }
  };

  return (
    <section className="container page-section">
      <div className="section-header-row">
        <div>
          <p className="eyebrow">Saved Titles</p>
          <h1 className="page-title">Your Reading List</h1>
          <p className="page-subtitle">
            Review saved books and submit borrow requests to the circulation desk.
          </p>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearList}
            className="nav-button"
          >
            Clear list
          </button>
        )}
      </div>

      {feedback && (
        <div
          className={`form-alert ${
            feedback.type === 'error' ? 'form-alert-error' : 'form-alert-success'
          }`}
          role="status"
        >
          {feedback.text}
        </div>
      )}

      {items.length === 0 ? (
        <div className="empty-panel">
          <p>Your reading list is empty.</p>
          <Link to="/" className="btn btn-primary">
            Browse catalog
          </Link>
        </div>
      ) : (
        <div className="reading-list-grid">
          {items.map((book) => (
            <article key={book.id} className="reading-list-item">
              <div className="reading-list-info">
                <h2 className="reading-list-title">
                  <Link to={`/books/${book.id}`}>{book.title}</Link>
                </h2>
                <p className="reading-list-author">{book.author}</p>
              </div>
              <div className="reading-list-actions">
                <button
                  type="button"
                  onClick={() => handleBorrow(book)}
                  disabled={submittingId === book.id}
                  className="btn btn-primary"
                >
                  {submittingId === book.id ? 'Requesting...' : 'Request Borrow'}
                </button>
                <button
                  type="button"
                  onClick={() => removeBook(book.id)}
                  className="nav-button"
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

