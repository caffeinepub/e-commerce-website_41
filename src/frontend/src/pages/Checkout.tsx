import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useCart } from '../hooks/useCart';
import { useGetProduct } from '../hooks/useQueries';
import { Loader2 } from 'lucide-react';

function OrderItem({ productId, quantity }: { productId: bigint; quantity: bigint }) {
  const { data: product } = useGetProduct(productId);

  if (!product) return null;

  const price = Number(product.price);
  const qty = Number(quantity);
  const subtotal = (price * qty) / 100;

  return (
    <div className="flex items-center gap-4">
      <img
        src={product.imageUrls[0] || '/assets/generated/product-headphones.dim_600x600.png'}
        alt={product.name}
        className="h-16 w-16 rounded-lg object-cover"
      />
      <div className="flex-1">
        <p className="font-medium text-charcoal">{product.name}</p>
        <p className="text-sm text-charcoal/70">Qty: {qty}</p>
      </div>
      <span className="font-semibold text-charcoal">${subtotal.toFixed(2)}</span>
    </div>
  );
}

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, total, completeOrder, isCompletingOrder } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.street.trim()) newErrors.street = 'Street address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.postalCode.trim()) newErrors.postalCode = 'Postal code is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      await completeOrder();
      navigate({ to: '/order-confirmation' });
    } catch (error) {
      console.error('Order failed:', error);
    }
  };

  if (cart.length === 0) {
    navigate({ to: '/cart' });
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="mb-8 text-3xl font-bold text-charcoal">Checkout</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-terracotta/20 bg-white p-6">
            <h2 className="mb-4 text-xl font-semibold text-charcoal">Shipping Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-charcoal">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full rounded-lg border ${
                    errors.name ? 'border-destructive' : 'border-terracotta/20'
                  } bg-white px-4 py-3 text-charcoal focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/20`}
                />
                {errors.name && <p className="mt-1 text-sm text-destructive">{errors.name}</p>}
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-charcoal">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full rounded-lg border ${
                    errors.email ? 'border-destructive' : 'border-terracotta/20'
                  } bg-white px-4 py-3 text-charcoal focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/20`}
                />
                {errors.email && <p className="mt-1 text-sm text-destructive">{errors.email}</p>}
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-charcoal">
                  Street Address *
                </label>
                <input
                  type="text"
                  value={formData.street}
                  onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                  className={`w-full rounded-lg border ${
                    errors.street ? 'border-destructive' : 'border-terracotta/20'
                  } bg-white px-4 py-3 text-charcoal focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/20`}
                />
                {errors.street && <p className="mt-1 text-sm text-destructive">{errors.street}</p>}
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-sm font-medium text-charcoal">
                    City *
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className={`w-full rounded-lg border ${
                      errors.city ? 'border-destructive' : 'border-terracotta/20'
                    } bg-white px-4 py-3 text-charcoal focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/20`}
                  />
                  {errors.city && <p className="mt-1 text-sm text-destructive">{errors.city}</p>}
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-charcoal">
                    State *
                  </label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className={`w-full rounded-lg border ${
                      errors.state ? 'border-destructive' : 'border-terracotta/20'
                    } bg-white px-4 py-3 text-charcoal focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/20`}
                  />
                  {errors.state && <p className="mt-1 text-sm text-destructive">{errors.state}</p>}
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-charcoal">
                    Postal Code *
                  </label>
                  <input
                    type="text"
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    className={`w-full rounded-lg border ${
                      errors.postalCode ? 'border-destructive' : 'border-terracotta/20'
                    } bg-white px-4 py-3 text-charcoal focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/20`}
                  />
                  {errors.postalCode && (
                    <p className="mt-1 text-sm text-destructive">{errors.postalCode}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isCompletingOrder}
            className="w-full rounded-full bg-terracotta px-8 py-4 font-semibold text-white transition-all hover:bg-terracotta/90 disabled:opacity-50"
          >
            {isCompletingOrder ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                Processing...
              </span>
            ) : (
              'Place Order'
            )}
          </button>
        </form>

        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border border-terracotta/20 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold text-charcoal">Order Summary</h2>
            
            <div className="mb-4 space-y-4 border-b border-terracotta/20 pb-4">
              {cart.map((item) => (
                <OrderItem
                  key={item.productId.toString()}
                  productId={item.productId}
                  quantity={item.quantity}
                />
              ))}
            </div>

            <div className="space-y-2 border-b border-terracotta/20 pb-4">
              <div className="flex justify-between text-charcoal/70">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-charcoal/70">
                <span>Shipping</span>
                <span>Free</span>
              </div>
            </div>

            <div className="mt-4 flex justify-between text-xl font-bold text-charcoal">
              <span>Total</span>
              <span className="text-terracotta">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
