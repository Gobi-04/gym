import React, { useState } from 'react';
import '../styles/Reviews.css';
import madhuImage from '../assets/Madhu.png';
import sureshImage from '../assets/Suresh.png';
import nithyaImage from '../assets/Nithya.png';

const DEFAULT_REVIEWS = [
  {
    id: 1,
    name: 'Shuganesh',
    image: madhuImage,
    rating: 5,
    message:
      'The gym is very clean and neat. their equipment were excellent and well maintained.The trainers are very supportive and good motivator'
  },
  {
    id: 2,
    name: 'Arnold',
    image: sureshImage,
    rating: 5,
    message:
      'Excellent gym to do exercise, caring and more encouraging.'
  },
  {
    id: 3,
    name: 'Sydney ',
    image: nithyaImage,
    rating: 5,
    message:
      'Highly recommend for really need a person to have a body fit.'
  }
];

function Reviews() {
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('fitguide-public-reviews') || '[]');
      if (Array.isArray(saved) && saved.length > 0) {
        return [...DEFAULT_REVIEWS, ...saved];
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_REVIEWS;
  });

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');

  const handleSubmitReview = (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanMessage) return;

    const newReview = {
      id: Date.now(),
      name: cleanName,
      rating,
      message: cleanMessage,
    };

    setReviews((prev) => {
      const updated = [...prev, newReview];
      const customOnly = updated.filter((item) => item.id > 3);
      try {
        localStorage.setItem('fitguide-public-reviews', JSON.stringify(customOnly));
      } catch {
        // ignore storage errors
      }
      return updated;
    });

    setName('');
    setRating(5);
    setMessage('');
    setShowForm(false);
  };

  return (
    <section className="reviews-section" id="reviews">

      <div className="reviews-container">

        <div className="reviews-header-row">
          <div className="reviews-heading">
            <p>Public Reviews</p>

            <h2>
              REAL <span>MEMBERS</span> REAL <span>RESULTS</span>
            </h2>
          </div>

          <button
            type="button"
            className="add-review-btn"
            onClick={() => setShowForm((prev) => !prev)}
          >
            <span>{showForm ? 'Close' : 'Review'}</span>
            <span className="review-btn-icon">{showForm ? '✕' : '+'}</span>
          </button>
        </div>

        {showForm && (
          <form className="review-form-card" onSubmit={handleSubmitReview}>
            <div className="review-form-top">
              <h3>Share Your Experience</h3>
              <div className="rating-selector" aria-label="Select star rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`star-btn ${star <= rating ? 'active' : ''}`}
                    onClick={() => setRating(star)}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div className="review-form-fields">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <textarea
                rows="3"
                placeholder="Write your review about trainers, equipment, or results..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <div className="review-form-actions">
              <button
                type="button"
                className="review-cancel-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
              <button type="submit" className="review-submit-btn">
                Submit Review
              </button>
            </div>
          </form>
        )}

        <div className="reviews-grid">

          {reviews.map((review) => (

            <div className="review-card" key={review.id}>

              <div className="review-user">

                {review.image ? (
                  <img
                    src={review.image}
                    alt={review.name}
                  />
                ) : (
                  <span className="review-avatar-fallback">
                    {review.name.charAt(0).toUpperCase()}
                  </span>
                )}

                <h3>{review.name}</h3>

              </div>

              <div className="review-stars">
                {'★ '.repeat(review.rating || 5).trim()}
              </div>

              <p className="review-message">
                {review.message}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Reviews;