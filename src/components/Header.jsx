import React, { useState } from 'react';
import { ShoppingCart, Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import AuthModal from './AuthModal';
import { Button } from './ui/Button';
import './Header.css';

function Header({ onNavigate, page }) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  const openAuth = (mode) => { setAuthMode(mode); setAuthOpen(true); };

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="title" onClick={() => onNavigate('catalog')}>
          Каталог книг
        </h1>
      </div>

      <div className="header-right">
        <Button variant="secondary" size="sm" onClick={toggleTheme} aria-label="Тема">
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </Button>

        {user ? (
          <div className="user-box">
            <span className="user-name">{user.name}</span>
            <Button variant="ghost" size="sm" onClick={logout}>
              Выйти
            </Button>
          </div>
        ) : (
          <div className="auth-buttons">
            <Button variant="ghost" size="sm" onClick={() => openAuth('login')}>
              Вход
            </Button>
            <Button variant="primary" size="sm" onClick={() => openAuth('register')}>
              Регистрация
            </Button>
          </div>
        )}

        <Button
          variant={page === 'cart' ? 'secondary' : 'primary'}
          size="sm"
          onClick={() => onNavigate('cart')}
        >
          <ShoppingCart size={16} /> {totalItems}
        </Button>
      </div>

      {authOpen && (
        <AuthModal
          mode={authMode}
          onClose={() => setAuthOpen(false)}
          onSwitchMode={setAuthMode}
        />
      )}
    </header>
  );
}

export default Header;