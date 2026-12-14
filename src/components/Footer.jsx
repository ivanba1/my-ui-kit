import React from 'react';
import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>© {year} Каталог книг</span>
        <a href="mailto:astashov.06@mail.ru" className="footer-mail">
          astashov.06@mail.ru
        </a>
      </div>
    </footer>
  );
}

export default Footer;