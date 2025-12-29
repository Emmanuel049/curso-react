import type { Product } from '../types/product';
import { useCartStore } from '../store/cartStore';
import { useFavoritesStore } from '../store/favoritesStore';
import { Link } from '@tanstack/react-router';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useCartStore((state) => state.addToCart);

  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const isFavorite = useFavoritesStore((state) =>
    state.isFavorite(product.id)
  );

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden card-hover transition-all duration-300 animate-fadeIn">
      <Link
        to="/products/$productId"
        params={{ productId: product.id.toString() }}
      >
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-48 object-contain p-4 bg-white transition-transform duration-300 hover:scale-110"
        />
      </Link>

      <div className="p-4">
        <Link
          to="/products/$productId"
          params={{ productId: product.id.toString() }}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-blue-600 transition-colors">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center mb-3">
          <span className="text-yellow-500">⭐</span>
          <span className="text-sm text-gray-600 ml-1">
            {product.rating.rate} ({product.rating.count})
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-blue-600">
            ${product.price.toFixed(2)}
          </span>

          <div className="flex gap-2 items-center">
            <button
              onClick={() => toggleFavorite(product)}
              className={`text-xl transition-all transform hover:scale-125 ${
                isFavorite ? 'text-red-500' : 'text-gray-400'
              }`}
              title="Agregar a favoritos"
            >
              ❤️
            </button>

            <button
              onClick={() => addToCart(product)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 transform hover:scale-105 active:scale-95 font-medium"
            >
              Agregar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
