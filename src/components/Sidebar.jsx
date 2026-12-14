import React from 'react';
import { X } from 'lucide-react';
import './Sidebar.css';

const CATEGORIES = ['Все', 'Классика', 'Антиутопия', 'Фэнтези', 'Фантастика', 'Ужасы', 'Детектив'];

function Sidebar({ isOpen, onClose, selectedCategory, onSelectCategory, sortBy, onSortChange }) {
  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>Каталог</h2>
          <button className="sidebar-close" onClick={onClose} aria-label="Закрыть">
            <X size={18} />
          </button>
        </div>

        <div className="sidebar-section">
          <h3>Категории</h3>
          <ul className="category-list">
            {CATEGORIES.map((cat) => (
              <li key={cat}>
                <button
                  className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => { onSelectCategory(cat); onClose(); }}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="sidebar-section">
          <h3>Сортировка</h3>
          <select className="sort-select" value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
            <option value="default">По умолчанию</option>
            <option value="price-asc">Цена по возрастанию</option>
            <option value="price-desc">Цена по убыванию</option>
            <option value="name">По названию</option>
            <option value="discount">По скидке</option>
          </select>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;