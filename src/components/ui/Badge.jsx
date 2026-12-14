import React from 'react';
import './Badge.css';

export function Badge({ children, color = 'primary', className = '' }) {
  return (
    <span className={`badge badge--${color} ${className}`}>{children}</span>
  );
}