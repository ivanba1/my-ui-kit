import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import { productsData } from './data/products';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { ReviewsProvider } from './contexts/ReviewsContext';
import { Toast } from './components/ui/Toast';
import './App.css';

function AppContent() {
  const [page, setPage] = useState('catalog');
  const [productId, setProductId] = useState(null);

  // Всегда наверх при смене страницы/товара и при обновлении
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page, productId]);

  const goCatalog = () => {
    setPage('catalog');
    setProductId(null);
  };

  const openProduct = (id) => {
    setProductId(id);
    setPage('product');
  };

  const goCart = () => {
    setPage('cart');
    setProductId(null);
  };

  const goBack = () => {
    setPage('catalog');
    setProductId(null);
  };

  const currentProduct = productsData.find((p) => p.id === productId);

  return (
    <div className="app">
      <Header
        onNavigate={(target) => {
          if (target === 'catalog') goCatalog();
          if (target === 'cart') goCart();
        }}
        page={page}
      />

      <main className="main">
        {page === 'catalog' && <CatalogPage onOpenProduct={openProduct} />}
        {page === 'product' && (
          <ProductPage product={currentProduct} onBack={goBack} />
        )}
        {page === 'cart' && (
          <CartPage onBack={goBack} onGoCatalog={goCatalog} />
        )}
      </main>

      <Footer />
      <Toast />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <ReviewsProvider>
            <AppContent />
          </ReviewsProvider>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;