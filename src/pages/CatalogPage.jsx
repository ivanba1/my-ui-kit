import React, { useEffect, useMemo, useState } from 'react';
import { Menu, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import Sidebar from '../components/Sidebar';
import { Button } from '../components/ui/Button';
import { SkeletonCard } from '../components/ui/Skeleton';
import { EmptyState } from '../components/ui/EmptyState';
import { productsData } from '../data/products';
import './CatalogPage.css';

const ITEMS_PER_PAGE = 10;

function CatalogPage({ onOpenProduct }) {
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [category, setCategory] = useState('Все');
  const [sortBy, setSortBy] = useState('default');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    setPage(1);
  }, [category, sortBy]);
useEffect(() => {
  window.scrollTo(0, 0);
}, [page]);

  const filtered = useMemo(() => {
    let result = [...productsData];
    if (category !== 'Все') {
      result = result.filter((p) => p.category === category);
    }
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'discount':
        result.sort((a, b) => b.discount - a.discount);
        break;
      default:
        break;
    }
    return result;
  }, [category, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);

  const visibleProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filtered.slice(start, start + ITEMS_PER_PAGE);
  }, [filtered, safePage]);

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
          <span className="toolbar-info">Найдено {filtered.length} книг</span>
        </div>

        {loading ? (
          <div className="catalog-grid">
            {Array(6)
              .fill(0)
              .map((_, i) => (
                <SkeletonCard key={i} />
              ))}
          </div>
        ) : filtered.length === 0 ? (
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
          <>
            <div className="catalog-grid">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenProduct={onOpenProduct}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={safePage === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeft size={16} /> Назад
                </Button>

                <div className="pagination-pages">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      className={`pagination-page ${
                        n === safePage ? 'active' : ''
                      }`}
                      onClick={() => setPage(n)}
                    >
                      {n}
                    </button>
                  ))}
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  disabled={safePage === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Вперёд <ChevronRight size={16} />
                </Button>
              </div>
            )}

            <p className="pagination-info">
              Страница {safePage} из {totalPages}
            </p>
          </>
        )}
      </div>
    </>
  );
}

export default CatalogPage;