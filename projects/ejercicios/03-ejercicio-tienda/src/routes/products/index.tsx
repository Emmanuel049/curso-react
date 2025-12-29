import { createFileRoute } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { productsApi } from '../../services/api';
import { ProductCard } from '../../components/ProductCard';
import { useState, useEffect } from 'react';
import { ProductSkeleton } from '../../components/ProductSkeleton';
import { ErrorMessage } from '../../components/ErrorMessage';

export const Route = createFileRoute('/products/')({
  component: ProductsComponent,
});

function ProductsComponent() {
  const { data: products, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: productsApi.getAll,
  });

  const [searchTerm] = useState('');
  const [precioMinimo] = useState(0);
  const [precioMaximo] = useState(100000);
  const [sortBy] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const PRODUCTS_PER_PAGE = 8;

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, precioMinimo, precioMaximo, sortBy]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, index) => (
          <ProductSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message="Error al cargar los productos" />;
  }

  const filtroProductos = products?.filter((product) => {
    const matchesPrice =
      product.price >= precioMinimo && product.price <= precioMaximo;

    const matchesSearch =
      product.title.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesPrice && matchesSearch;
  });

  const productosOrdenados = [...(filtroProductos || [])].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'rating':
        return b.rating.rate - a.rating.rate;
      case 'reviews':
        return b.rating.count - a.rating.count;
      default:
        return 0;
    }
  });

  const totalPages = Math.ceil(
    productosOrdenados.length / PRODUCTS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const endIndex = startIndex + PRODUCTS_PER_PAGE;

  const productosPaginados = productosOrdenados.slice(
    startIndex,
    endIndex
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Todos los Productos</h1>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {productosPaginados.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-2 rounded-lg border disabled:opacity-50"
          >
            ← Anterior
          </button>

          {Array.from({ length: totalPages }).map((_, index) => {
            const page = index + 1;
            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-2 rounded-lg border ${
                  page === currentPage
                    ? 'bg-blue-600 text-white'
                    : ''
                }`}
              >
                {page}
              </button>
            );
          })}

          <button
            onClick={() =>
              setCurrentPage((p) => Math.min(p + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-3 py-2 rounded-lg border disabled:opacity-50"
          >
            Siguiente →
          </button>
        </div>
      )}
    </div>
  );
}
