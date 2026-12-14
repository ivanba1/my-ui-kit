import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

const ReviewsContext = createContext(null);
const STORAGE_KEY = 'reviews';

export function ReviewsProvider({ children }) {
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  }, [reviews]);

  const addRating = useCallback((productId, value) => {
    setReviews((prev) => {
      const entry = prev[productId] || { ratings: [], comments: [] };
      return {
        ...prev,
        [productId]: {
          ...entry,
          ratings: [...entry.ratings, value],
        },
      };
    });
  }, []);

  const addComment = useCallback((productId, { author, text }) => {
    setReviews((prev) => {
      const entry = prev[productId] || { ratings: [], comments: [] };
      const comment = {
        id: Date.now(),
        author: author || 'Гость',
        text,
        date: new Date().toLocaleDateString('ru-RU'),
      };
      return {
        ...prev,
        [productId]: {
          ...entry,
          comments: [comment, ...entry.comments],
        },
      };
    });
  }, []);

  const getProductReviews = useCallback(
    (productId) => reviews[productId] || { ratings: [], comments: [] },
    [reviews]
  );

  const getAverageRating = useCallback(
    (productId) => {
      const r = reviews[productId]?.ratings || [];
      if (!r.length) return null;
      return (r.reduce((s, v) => s + v, 0) / r.length).toFixed(1);
    },
    [reviews]
  );

  const value = useMemo(
    () => ({
      reviews,
      addRating,
      addComment,
      getProductReviews,
      getAverageRating,
    }),
    [reviews, addRating, addComment, getProductReviews, getAverageRating]
  );

  return (
    <ReviewsContext.Provider value={value}>
      {children}
    </ReviewsContext.Provider>
  );
}

export function useReviews() {
  const ctx = useContext(ReviewsContext);
  if (!ctx) throw new Error('useReviews must be used within ReviewsProvider');
  return ctx;
}