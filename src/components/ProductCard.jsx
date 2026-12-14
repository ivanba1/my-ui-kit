import React from 'react';
import { Star } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { Badge } from './ui/Badge';
import { Price } from './ui/Price';
import { Button } from './ui/Button';
import './ProductCard.css';

function ProductCard({ product, onOpenProduct }) {
  const { addToCart } = useCart();
  const { name, author, price, discount, description, category, rating, inStock, isNew } = product;

  const hasDiscount = discount > 0;
  const discountedPrice = hasDiscount
    ? Math.round(price * (1 - discount / 100))
    : price;

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div
      className="product-card"
      onClick={() => onOpenProduct(product.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') onOpenProduct(product.id); }}
    >
      <div className="product-badges">
        <Badge color="muted">{category}</Badge>
        {hasDiscount && <Badge color="danger">−{discount}%</Badge>}
        {isNew && <Badge color="success">Новинка</Badge>}
      </div>

      <h2 className="product-name">{name}</h2>
      <p className="product-author">{author}</p>
      <p className="product-description">{description}</p>

      <div className="product-rating">
        <Star size={14} fill="currentColor" /> {rating}
        <span className="product-stock">В наличии {inStock}</span>
      </div>

      <div className="product-price-block">
        <Price value={discountedPrice} old={hasDiscount ? price : null} />
      </div>

      <Button variant="primary" size="sm" onClick={handleAdd} className="add-btn">
        В корзину
      </Button>
    </div>
  );
}

export default ProductCard;