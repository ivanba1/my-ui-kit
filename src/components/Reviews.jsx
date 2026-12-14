import React, { useState } from 'react';
import { Button } from './ui/Button';
import { useReviews } from '../contexts/ReviewsContext';
import { useAuth } from '../contexts/AuthContext';
import RatingStars from './RatingStars';
import './Reviews.css';

export default function Reviews({ productId }) {
  const { getProductReviews, addRating, addComment, getAverageRating } = useReviews();
  const { user } = useAuth();
  const [text, setText] = useState('');
  const [myRating, setMyRating] = useState(0);

  const data = getProductReviews(productId);
  const avg = getAverageRating(productId);

  const handleRating = (n) => {
    setMyRating(n);
    addRating(productId, n);
  };

  const handleComment = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!text.trim()) return;
    addComment(productId, {
      author: user?.name || 'Гость',
      text: text.trim(),
    });
    setText('');
  };

  return (
    <section className="reviews" onClick={(e) => e.stopPropagation()}>
      <div className="reviews-header">
        <h3>Отзывы {data.comments.length > 0 && `(${data.comments.length})`}</h3>
        {avg && <span className="reviews-avg">Средняя оценка {avg}</span>}
      </div>

      <div className="reviews-rating-row">
        <span>Оцените книгу</span>
        <RatingStars value={myRating} onSelect={handleRating} />
      </div>

      <form className="reviews-form" onSubmit={handleComment}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ваш комментарий"
          rows={3}
        />
        <Button type="submit" variant="primary" size="sm">
          Оставить комментарий
        </Button>
      </form>

      {data.comments.length === 0 ? (
        <p className="reviews-empty">Пока нет комментариев</p>
      ) : (
        <ul className="reviews-list">
          {data.comments.map((c) => (
            <li key={c.id} className="reviews-item">
              <div className="reviews-item-head">
                <strong>{c.author}</strong>
                <span>{c.date}</span>
              </div>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}