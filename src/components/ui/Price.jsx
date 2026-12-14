import React from 'react';
import './Price.css';

export function Price({ value, old }) {
  const formatted = value.toLocaleString('ru-RU') + ' ₽';
  return (
    <span className="price">
      {old && <s className="price__old">{old.toLocaleString('ru-RU')} ₽</s>}
      <strong className="price__new">{formatted}</strong>
    </span>
  );
}