import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Price } from '../components/ui/Price';
import { Card } from '../components/ui/Card';
import DiscountButton from '../components/DiscountButton';
import Reviews from '../components/Reviews';
import RatingStars from '../components/RatingStars';
import { useReviews } from '../contexts/ReviewsContext';
import './ProductPage.css';

function ProductPage({ product, onBack }) {
  const { addToCart } = useCart();
  const { getAverageRating } = useReviews();
  const [showDiscount, setShowDiscount] = useState(false);

  if (!product) return null;

  const { id, name, author, price, discount, description, category, rating, inStock, isNew } = product;
  const hasDiscount = discount > 0;
  const discountedPrice = hasDiscount
    ? Math.round(price * (1 - discount / 100))
    : price;

  const userAvg = getAverageRating(id);
  const displayRating = userAvg || rating;

  const handleAdd = () => {
    addToCart({ ...product, discount: showDiscount ? discount : 0 });
  };

  return (
    <div className="product-page">
      <Button variant="secondary" size="sm" onClick={onBack}>
        <ArrowLeft size={16} /> Назад к каталогу
      </Button>

      <Card className="product-detail">
        <div className="product-badges">
          <Badge color="muted">{category}</Badge>
          {hasDiscount && <Badge color="danger">−{discount}%</Badge>}
          {isNew && <Badge color="success">Новинка</Badge>}
        </div>

        <h1 className="product-detail-name">{name}</h1>
        <p className="product-detail-author">{author}</p>
        <p className="product-detail-description">{description}</p>

        <div className="product-detail-meta">
          <RatingStars value={Math.round(Number(displayRating))} size={16} />
          <span>Рейтинг {displayRating}</span>
          <span>· В наличии {inStock}</span>
        </div>

        <div className="product-detail-price">
          <Price value={discountedPrice} old={showDiscount && hasDiscount ? price : null} />
        </div>

        <div className="product-detail-actions">
          {hasDiscount && (
            <DiscountButton
              discount={discount}
              active={showDiscount}
              onClick={() => setShowDiscount((v) => !v)}
            />
          )}
          <Button variant="primary" onClick={handleAdd}>
            В корзину
          </Button>
        </div>

        <Reviews productId={id} />
      </Card>
    </div>
  );
}

export default ProductPage;