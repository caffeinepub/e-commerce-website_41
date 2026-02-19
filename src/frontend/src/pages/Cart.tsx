import { Link, useNavigate } from '@tanstack/react-router';
import { useCart } from '../hooks/useCart';
import { useGetProduct } from '../hooks/useQueries';
import { Minus, Plus, Trash2, ShoppingBag, Loader2 } from 'lucide-react';

function CartItemRow({ productId, quantity }: { productId: bigint; quantity: bigint }) {
  const { data: product, isLoading } = useGetProduct(productId);
  const { updateQuantity, removeFromCart, isUpdating } = useCart();

  if (isLoading || !product) {
    return (
      <div className="flex items-center gap-4 rounded-xl border border-terracotta/20 bg-white p-4">
        <div className="h-24 w-24 animate-pulse rounded-lg bg-cream" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-32 animate-pulse rounded bg-cream" />
          <div className="h-4 w-24 animate-pulse rounded bg-cream" />
        </div>
      </div>
    );
  }

  const price = Number(product.price);
  const qty = Number(quantity);
  const subtotal = (price * qty) / 100;

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-terracotta/20 bg-white p-4 sm:flex-row sm:items-center">
      <img
        src={product.imageUrls[0] || '/assets/generated/product-headphones.dim_600x600.png'}
        alt={product.name}
        className="h-24 w-24 rounded-lg object-cover"
      />
      
      <div className="flex-1">
        <h3 className="mb-1 font-semibold text-charcoal">{product.name}</h3>
        <p className="text-sm text-charcoal/70">${(price / 100).toFixed(2)} each</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => updateQuantity(productId, BigInt(Math.max(1, qty - 1)))}
          disabled={isUpdating || qty <= 1}
          className="rounded-full border border-terracotta/20 p-1.5 transition-colors hover:bg-terracotta/10 disabled:opacity-50"
        >
          <Minus className="h-4 w-4 text-charcoal" />
        </button>
        <span className="w-8 text-center font-semibold text-charcoal">{qty}</span>
        <button
          onClick={() => updateQuantity(productId, BigInt(qty + 1))}
          disabled={isUpdating}
          className="rounded-full border border-terracotta/20 p-1.5 transition-colors hover:bg-terracotta/10 disabled:opacity-50"
        >
          <Plus className="h-4 w-4 text-charcoal" />
        </button>
      </div>

      <div className="flex items-center gap-4">
        <span className="min-w-[80px] text-right text-lg font-bold text-terracotta">
          ${subtotal.toFixed(2)}
        </span>
        <button
          onClick={() => removeFromCart(productId)}
          disabled={isUpdating}
          className="rounded-full p-2 text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-50"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

export default function Cart() {
  const navigate = useNavigate();
  const { cart, isLoading, total } = useCart();

  if (isLoading) {
    return (
      <div className="flex min-h-[600px] items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-terracotta" />
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
          <ShoppingBag className="mb-4 h-16 w-16 text-charcoal/30" />
          <h2 className="mb-2 text-2xl font-bold text-charcoal">Your cart is empty</h2>
          <p className="mb-6 text-charcoal/70">Add some products to get started</p>
          <Link
            to="/"
            className="rounded-full bg-terracotta px-8 py-3 font-semibold text-white transition-all hover:bg-terracotta/90"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="mb-8 text-3xl font-bold text-charcoal">Shopping Cart</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {cart.map((item) => (
            <CartItemRow
              key={item.productId.toString()}
              productId={item.productId}
              quantity={item.quantity}
            />
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border border-terracotta/20 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-bold text-charcoal">Order Summary</h2>
            
            <div className="mb-4 space-y-2 border-b border-terracotta/20 pb-4">
              <div className="flex justify-between text-charcoal/70">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-charcoal/70">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
            </div>

            <div className="mb-6 flex justify-between text-xl font-bold text-charcoal">
              <span>Total</span>
              <span className="text-terracotta">${total.toFixed(2)}</span>
            </div>

            <button
              onClick={() => navigate({ to: '/checkout' })}
              className="w-full rounded-full bg-terracotta px-8 py-4 font-semibold text-white transition-all hover:bg-terracotta/90"
            >
              Proceed to Checkout
            </button>

            <Link
              to="/"
              className="mt-4 block text-center text-sm text-charcoal/70 transition-colors hover:text-terracotta"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
