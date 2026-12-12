import { useMemo } from "react";
import { useCart } from "./CartContext.jsx";

export const SHIPPING_THRESHOLD = 499;
export const SHIPPING_FEE = 40;
export const TAX_RATE = 0.18;

// Cart lines plus totals. (The server recalculates these when the order is placed.)
export default function useCartDetails() {
  const { items } = useCart();
  return useMemo(() => {
    const subtotal = items.reduce((s, l) => s + l.price * l.qty, 0);
    const shipping = subtotal === 0 || subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const tax = subtotal * TAX_RATE;
    return { lines: items, subtotal, shipping, tax, total: subtotal + shipping + tax };
  }, [items]);
}
