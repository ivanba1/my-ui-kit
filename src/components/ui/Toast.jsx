import React from 'react';
import { useCart } from '../../contexts/CartContext';
import './Toast.css';

export function Toast() {
  const { toast } = useCart();
  if (!toast) return null;
  return <div className="toast">{toast}</div>;
}