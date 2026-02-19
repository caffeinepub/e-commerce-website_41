import { Link } from '@tanstack/react-router';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../hooks/useCart';

export default function CartIcon() {
  const { cart } = useCart();
  
  const itemCount = cart.reduce((total, item) => total + Number(item.quantity), 0);

  return (
    <Link
      to="/cart"
      className="relative rounded-full p-2 transition-colors hover:bg-terracotta/10"
    >
      <ShoppingCart className="h-6 w-6 text-charcoal" />
      {itemCount > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-terracotta text-xs font-bold text-white">
          {itemCount > 9 ? '9+' : itemCount}
        </span>
      )}
    </Link>
  );
}
