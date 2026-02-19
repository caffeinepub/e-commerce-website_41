import { Link } from '@tanstack/react-router';
import type { Product } from '../backend';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const price = Number(product.price);
  const imageUrl = product.imageUrls[0] || '/assets/generated/product-headphones.dim_600x600.png';

  return (
    <Link
      to="/product/$id"
      params={{ id: product.id.toString() }}
      className="group block overflow-hidden rounded-2xl border border-terracotta/20 bg-white shadow-sm transition-all hover:shadow-lg"
    >
      <div className="aspect-square overflow-hidden bg-cream">
        <img
          src={imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <h3 className="mb-2 text-lg font-semibold text-charcoal line-clamp-1">
          {product.name}
        </h3>
        <p className="mb-3 text-sm text-charcoal/70 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-terracotta">
            ${(price / 100).toFixed(2)}
          </span>
          {product.stockQuantity > 0 ? (
            <span className="text-xs font-medium text-sage">In Stock</span>
          ) : (
            <span className="text-xs font-medium text-destructive">Out of Stock</span>
          )}
        </div>
      </div>
    </Link>
  );
}
