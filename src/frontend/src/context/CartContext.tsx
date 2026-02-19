import { createContext, type ReactNode, useState, useEffect } from 'react';
import type { CartItem } from '../backend';
import { useActor } from '../hooks/useActor';

interface CartContextType {
  cart: CartItem[];
  isLoading: boolean;
  isAddingToCart: boolean;
  isUpdating: boolean;
  isCompletingOrder: boolean;
  total: number;
  addToCart: (productId: bigint, quantity: bigint) => Promise<void>;
  updateQuantity: (productId: bigint, quantity: bigint) => Promise<void>;
  removeFromCart: (productId: bigint) => Promise<void>;
  completeOrder: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

function getCustomerId(): string {
  let customerId = localStorage.getItem('customerId');
  if (!customerId) {
    customerId = `customer-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('customerId', customerId);
  }
  return customerId;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { actor } = useActor();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isCompletingOrder, setIsCompletingOrder] = useState(false);

  const customerId = getCustomerId();

  const refreshCart = async () => {
    if (!actor) return;
    try {
      const cartItems = await actor.getCart(customerId);
      setCart(cartItems);
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshCart();
  }, [actor]);

  const addToCart = async (productId: bigint, quantity: bigint) => {
    if (!actor) return;
    setIsAddingToCart(true);
    try {
      await actor.addToCart(customerId, productId, quantity);
      await refreshCart();
    } catch (error) {
      console.error('Failed to add to cart:', error);
      throw error;
    } finally {
      setIsAddingToCart(false);
    }
  };

  const updateQuantity = async (productId: bigint, quantity: bigint) => {
    if (!actor) return;
    setIsUpdating(true);
    try {
      const existingItem = cart.find((item) => item.productId === productId);
      if (existingItem) {
        const updatedCart = cart.filter((item) => item.productId !== productId);
        setCart(updatedCart);
        await actor.addToCart(customerId, productId, quantity);
        await refreshCart();
      }
    } catch (error) {
      console.error('Failed to update quantity:', error);
      await refreshCart();
    } finally {
      setIsUpdating(false);
    }
  };

  const removeFromCart = async (productId: bigint) => {
    if (!actor) return;
    setIsUpdating(true);
    try {
      const updatedCart = cart.filter((item) => item.productId !== productId);
      setCart(updatedCart);
      await refreshCart();
    } catch (error) {
      console.error('Failed to remove from cart:', error);
      await refreshCart();
    } finally {
      setIsUpdating(false);
    }
  };

  const completeOrder = async () => {
    if (!actor) return;
    setIsCompletingOrder(true);
    try {
      await actor.completeOrder(customerId);
      setCart([]);
    } catch (error) {
      console.error('Failed to complete order:', error);
      throw error;
    } finally {
      setIsCompletingOrder(false);
    }
  };

  const total = cart.reduce((sum, item) => {
    return sum + Number(item.quantity);
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        isLoading,
        isAddingToCart,
        isUpdating,
        isCompletingOrder,
        total,
        addToCart,
        updateQuantity,
        removeFromCart,
        completeOrder,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
