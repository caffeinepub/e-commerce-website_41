import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetProduct } from '../hooks/useQueries';
import { useCart } from '../hooks/useCart';
import { useState } from 'react';
import { Minus, Plus, ShoppingCart, Loader2, ArrowLeft } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams({ from: '/product/$id' });
  const navigate = useNavigate();
  const { data: product, isLoading, error } = useGetProduct(BigInt(id));
  const { addToCart, isAddingToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (isLoading) {
    return (
      <div className="flex min-h-[600px] items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-terracotta" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
          <p className="mb-4 text-xl font-semibold text-charcoal">Product not found</p>
          <button
            onClick={() => navigate({ to: '/' })}
            className="flex items-center gap-2 text-terracotta hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to shop
          </button>
        </div>
      </div>
    );
  }

  const price = Number(product.price);
  const inStock = Number(product.stockQuantity) > 0;
  const maxQuantity = Math.min(Number(product.stockQuantity), 10);

  const handleAddToCart = async () => {
    await addToCart(product.id, BigInt(quantity));
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <button
        onClick={() => navigate({ to: '/' })}
        className="mb-8 flex items-center gap-2 text-charcoal/70 transition-colors hover:text-terracotta"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to shop
      </button>

      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-terracotta/20 bg-cream">
            <img
              src={product.imageUrls[0] || '/assets/generated/product-headphones.dim_600x600.png'}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          {product.imageUrls.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {product.imageUrls.slice(1, 5).map((url, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-lg border border-terracotta/20 bg-cream"
                >
                  <img src={url} alt={`${product.name} ${index + 2}`} className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <span className="mb-2 inline-block rounded-full bg-sage/20 px-3 py-1 text-sm font-medium text-sage">
              {product.category}
            </span>
            <h1 className="mb-4 text-4xl font-bold text-charcoal">{product.name}</h1>
            <p className="text-3xl font-bold text-terracotta">
              ${(price / 100).toFixed(2)}
            </p>
          </div>

          <div className="border-t border-terracotta/20 pt-6">
            <h2 className="mb-3 text-lg font-semibold text-charcoal">Description</h2>
            <p className="leading-relaxed text-charcoal/80">{product.description}</p>
          </div>

          <div className="border-t border-terracotta/20 pt-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-charcoal">Availability:</span>
              {inStock ? (
                <span className="text-sm font-semibold text-sage">
                  In Stock ({product.stockQuantity.toString()} available)
                </span>
              ) : (
                <span className="text-sm font-semibold text-destructive">Out of Stock</span>
              )}
            </div>

            {inStock && (
              <>
                <div className="mb-6">
                  <label className="mb-2 block text-sm font-medium text-charcoal">
                    Quantity
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                      className="rounded-full border border-terracotta/20 p-2 transition-colors hover:bg-terracotta/10 disabled:opacity-50"
                    >
                      <Minus className="h-4 w-4 text-charcoal" />
                    </button>
                    <span className="w-12 text-center text-lg font-semibold text-charcoal">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(maxQuantity, quantity + 1))}
                      disabled={quantity >= maxQuantity}
                      className="rounded-full border border-terracotta/20 p-2 transition-colors hover:bg-terracotta/10 disabled:opacity-50"
                    >
                      <Plus className="h-4 w-4 text-charcoal" />
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  disabled={isAddingToCart}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-8 py-4 font-semibold text-white transition-all hover:bg-terracotta/90 disabled:opacity-50"
                >
                  {isAddingToCart ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <>
                      <ShoppingCart className="h-5 w-5" />
                      Add to Cart
                    </>
                  )}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
