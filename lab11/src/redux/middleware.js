import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREMENT_QUANTITY,
  DECREMENT_QUANTITY,
  CLEAR_CART,
} from "./actions";

const CART_STORAGE_KEY = "iot_hardware_cart";

const CART_MUTATING_ACTIONS = new Set([
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREMENT_QUANTITY,
  DECREMENT_QUANTITY,
  CLEAR_CART,
]);

export const loadCartFromStorage = () => {
  try {
    const serialized = localStorage.getItem(CART_STORAGE_KEY);
    if (!serialized) return undefined;

    const parsedItems = JSON.parse(serialized);
    if (!Array.isArray(parsedItems)) return undefined;

    return {
      cart: {
        items: parsedItems,
        modalItem: null,
      },
    };
  } catch (error) {
    console.warn("Failed to load cart from localStorage:", error);
    return undefined;
  }
};

export const cartStorageMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  if (CART_MUTATING_ACTIONS.has(action.type)) {
    try {
      const { items } = store.getState().cart;
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.warn("Failed to save cart to localStorage:", error);
    }
  }

  return result;
};