import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import './AuthModal.css';

function AuthModal({ mode, onClose, onSwitchMode }) {
  const { register, login } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const isLogin = mode === 'login';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password || (!isLogin && !name)) {
      setError('Заполните все поля');
      return;
    }
    if (password.length < 4) {
      setError('Пароль должен быть минимум 4 символа');
      return;
    }
    const result = isLogin
      ? login({ email, password })
      : register({ name, email, password });
    if (!result.ok) { setError(result.error); return; }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <Card className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isLogin ? 'Вход' : 'Регистрация'}</h2>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Закрыть">
            <X size={18} />
          </Button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <label className="field">
              <span>Имя</span>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Введите имя" />
            </label>
          )}
          <label className="field">
            <span>Email</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@mail.com" />
          </label>
          <label className="field">
            <span>Пароль</span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Минимум 4 символа" />
          </label>
          {error && <p className="error-text">{error}</p>}
          <Button variant="primary" type="submit">
            {isLogin ? 'Войти' : 'Зарегистрироваться'}
          </Button>
        </form>

        <p className="switch-text">
          {isLogin ? 'Нет аккаунта? ' : 'Уже есть аккаунт? '}
          <Button variant="ghost" size="sm" onClick={() => onSwitchMode(isLogin ? 'register' : 'login')}>
            {isLogin ? 'Регистрация' : 'Вход'}
          </Button>
        </p>
      </Card>
    </div>
  );
}

export default AuthModal;