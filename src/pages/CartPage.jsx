import React, { useState } from 'react';
import { ArrowLeft, ShoppingCart, Trash2 } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import './CartPage.css';

function CartPage({ onBack, onGoCatalog }) {
  const { cart, increaseQty, decreaseQty, removeFromCart, clearCart, totalPrice } = useCart();
  const [paid, setPaid] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <Button variant="secondary" size="sm" onClick={onBack}>
          <ArrowLeft size={16} /> Назад
        </Button>
        <h1>Корзина</h1>

        {paid ? (
          <EmptyState
            title="Спасибо за заказ!"
            description="Оплата прошла успешно"
            action={
              <Button variant="primary" onClick={onGoCatalog}>
                Перейти в каталог
              </Button>
            }
          />
        ) : (
          <EmptyState
            icon={<ShoppingCart size={28} />}
            title="Корзина пуста"
            description="Добавьте книги из каталога"
            action={
              <Button variant="primary" onClick={onGoCatalog}>
                Перейти в каталог
              </Button>
            }
          />
        )}
      </div>
    );
  }

  const handleCheckout = () => {
    clearCart();
    setPaid(true);
  };

  return (
    <div className="cart-page">
      <Button variant="secondary" size="sm" onClick={onBack}>
        <ArrowLeft size={16} /> Назад
      </Button>
      <h1>Корзина</h1>

      <ul className="cart-page-list">
        {cart.map((item) => (
          <Card key={item.id} className="cart-page-item">
            <div>
              <p className="cart-page-name">{item.name}</p>
              <p className="cart-page-price">
                {item.price.toLocaleString('ru-RU')} ₽ × {item.quantity} —{' '}
                <strong>{(item.price * item.quantity).toLocaleString('ru-RU')} ₽</strong>
              </p>
            </div>

            <div className="cart-page-controls">
              <Button variant="secondary" size="sm" onClick={() => decreaseQty(item.id)}>−</Button>
              <span>{item.quantity}</span>
              <Button variant="secondary" size="sm" onClick={() => increaseQty(item.id)}>+</Button>
              <Button variant="ghost" size="sm" onClick={() => removeFromCart(item.id)}>
                <Trash2 size={16} />
              </Button>
            </div>
          </Card>
        ))}
      </ul>

      <div className="cart-page-total">
        <span>Итого</span>
        <strong>{totalPrice.toLocaleString('ru-RU')} ₽</strong>
      </div>

      <Button variant="primary" onClick={handleCheckout} className="clear-btn">
        Перейти к оплате
      </Button>

      <Button variant="secondary" onClick={clearCart} className="clear-btn">
        Очистить корзину
      </Button>
    </div>
  );
}

export default CartPage;