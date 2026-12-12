import { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "pitor-cart-v2";

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

// Cart items are snapshots: { id, name, price, image, tint, qty }.
function reducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const { id, name, price, image, tint } = action.product;
      const exists = state.find((i) => i.id === id);
      if (exists)
        return state.map((i) => (i.id === id ? { ...i, qty: Math.min(i.qty + action.qty, 99) } : i));
      return [...state, { id, name, price, image, tint, qty: action.qty }];
    }
    case "SET_QTY":
      return state.map((i) => (i.id === action.id ? { ...i, qty: Math.max(1, Math.min(action.qty, 99)) } : i));
    case "REMOVE":
      return state.filter((i) => i.id !== action.id);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [], load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable: cart still works for this session */
    }
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      addToCart: (product, qty = 1) => dispatch({ type: "ADD", product, qty }),
      setQty: (id, qty) => dispatch({ type: "SET_QTY", id, qty }),
      removeItem: (id) => dispatch({ type: "REMOVE", id }),
      clearCart: () => dispatch({ type: "CLEAR" }),
    }),
    [items]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
};
