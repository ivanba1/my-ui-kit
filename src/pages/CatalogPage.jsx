import React, { useEffect, useMemo, useState } from 'react';
import { Menu } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import Sidebar from '../components/Sidebar';
import { Button } from '../components/ui/Button';
import { SkeletonCard } from '../components/ui/Skeleton';
import { EmptyState } from '../components/ui/EmptyState';
import { productsData } from '../data/products';
import './CatalogPage.css';

function CatalogPage({ onOpenProduct }) {
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [category, setCategory] = useState('Все');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  const visibleProducts = useMemo(() => {
    let result = [...productsData];
    if (category !== 'Все') result = result.filter((p) => p.category === category);
    switch (sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'name': result.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'discount': result.sort((a, b) => b.discount - a.discount); break;
      default: break;
    }
    return result;
  }, [category, sortBy]);

  return (
    <>
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        selectedCategory={category}
        onSelectCategory={setCategory}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      <div className="catalog-wrap">
        <div className="catalog-toolbar">
          <Button variant="secondary" size="sm" onClick={() => setSidebarOpen(true)}>
            <Menu size={16} /> Каталог и сортировка
          </Button>
          <span className="toolbar-info">Найдено {visibleProducts.length} книг</span>
        </div>

        {loading ? (
          <div className="catalog-grid">
            {Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : visibleProducts.length === 0 ? (
          <EmptyState
            title="Ничего не найдено"
            description="Попробуйте выбрать другую категорию"
            action={
              <Button variant="primary" onClick={() => setCategory('Все')}>
                Сбросить фильтр
              </Button>
            }
          />
        ) : (
          <div className="catalog-grid">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenProduct={onOpenProduct}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default CatalogPage;