import { Link } from '@tanstack/react-router';
import { CheckCircle, Package } from 'lucide-react';

export default function OrderConfirmation() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-6 flex justify-center">
          <div className="rounded-full bg-sage/20 p-6">
            <CheckCircle className="h-16 w-16 text-sage" />
          </div>
        </div>

        <h1 className="mb-4 text-4xl font-bold text-charcoal">Order Confirmed!</h1>
        <p className="mb-8 text-lg text-charcoal/70">
          Thank you for your purchase. Your order has been successfully placed and will be processed shortly.
        </p>

        <div className="mb-8 rounded-2xl border border-terracotta/20 bg-white p-8">
          <div className="mb-4 flex items-center justify-center gap-3">
            <Package className="h-6 w-6 text-terracotta" />
            <h2 className="text-xl font-semibold text-charcoal">What's Next?</h2>
          </div>
          <p className="text-charcoal/70">
            You will receive a confirmation email shortly with your order details. We'll notify you when your items are shipped.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            to="/"
            className="rounded-full bg-terracotta px-8 py-3 font-semibold text-white transition-all hover:bg-terracotta/90"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
