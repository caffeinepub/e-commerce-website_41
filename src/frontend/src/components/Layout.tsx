import { Link, Outlet } from '@tanstack/react-router';
import { ShoppingBag } from 'lucide-react';
import { SiFacebook, SiX, SiInstagram } from 'react-icons/si';
import CartIcon from './CartIcon';
import { getImagePath } from '../utils/imageHelpers';

export default function Layout() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'ecommerce-app'
  );

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <header className="sticky top-0 z-50 border-b border-terracotta/20 bg-cream/95 backdrop-blur supports-[backdrop-filter]:bg-cream/80">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
            <img src={getImagePath('logo.dim_200x200.png')} alt="Logo" className="h-10 w-10" />
            <span className="text-xl font-bold text-terracotta">Commerce Hub</span>
          </Link>
          
          <nav className="hidden items-center gap-8 md:flex">
            <Link
              to="/"
              className="text-sm font-medium text-charcoal transition-colors hover:text-terracotta"
            >
              Shop
            </Link>
            <Link
              to="/cart"
              className="text-sm font-medium text-charcoal transition-colors hover:text-terracotta"
            >
              Cart
            </Link>
          </nav>

          <CartIcon />
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-terracotta/20 bg-sage/10 py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <ShoppingBag className="h-6 w-6 text-terracotta" />
                <span className="text-lg font-bold text-charcoal">Commerce Hub</span>
              </div>
              <p className="text-sm text-charcoal/70">
                Your trusted destination for quality products with a curated selection of electronics, clothing, and home decor.
              </p>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-charcoal">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/" className="text-charcoal/70 transition-colors hover:text-terracotta">
                    Shop All
                  </Link>
                </li>
                <li>
                  <Link to="/cart" className="text-charcoal/70 transition-colors hover:text-terracotta">
                    Shopping Cart
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-charcoal">
                Connect
              </h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="text-charcoal/70 transition-colors hover:text-terracotta"
                  aria-label="Facebook"
                >
                  <SiFacebook className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-charcoal/70 transition-colors hover:text-terracotta"
                  aria-label="X (Twitter)"
                >
                  <SiX className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-charcoal/70 transition-colors hover:text-terracotta"
                  aria-label="Instagram"
                >
                  <SiInstagram className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-terracotta/20 pt-8 text-center text-sm text-charcoal/70">
            <p>
              © {currentYear} Commerce Hub. Built with ❤️ using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-terracotta transition-colors hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
