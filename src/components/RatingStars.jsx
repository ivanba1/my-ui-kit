import React, { useState } from 'react';
import { Star } from 'lucide-react';

export function RatingStars({ value = 0, onSelect, size = 18 }) {
  const [hover, setHover] = useState(0);
  const active = hover || value;

  return (
    <div className="rating-stars" role="group" aria-label="Оценка">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className="rating-star"
          disabled={!onSelect}
          onMouseEnter={() => onSelect && setHover(n)}
          onMouseLeave={() => onSelect && setHover(0)}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (onSelect) onSelect(n);
          }}
          aria-label={`Оценка ${n}`}
          style={{
            background: 'transparent',
            border: 'none',
            cursor: onSelect ? 'pointer' : 'default',
            padding: 0,
            color: 'inherit',
          }}
        >
          <Star
            size={size}
            fill={n <= active ? 'currentColor' : 'none'}
            stroke="currentColor"
          />
        </button>
      ))}
    </div>
  );
}

export default RatingStars;