export const ADD_TO_CART = "ADD_TO_CART";
export const REMOVE_FROM_CART = "REMOVE_FROM_CART";
export const INCREMENT_QUANTITY = "INCREMENT_QUANTITY";
export const DECREMENT_QUANTITY = "DECREMENT_QUANTITY";
export const CLEAR_CART = "CLEAR_CART";
export const CLOSE_CART_MODAL = "CLOSE_CART_MODAL";

export const addToCart = (device, quantity = 1, packageType = "Standard") => ({
  type: ADD_TO_CART,
  payload: {
    device,
    quantity: Math.max(1, Number(quantity) || 1),
    packageType,
  },
});

export const removeFromCart = (cartKey) => ({
  type: REMOVE_FROM_CART,
  payload: cartKey,
});

export const incrementQuantity = (cartKey) => ({
  type: INCREMENT_QUANTITY,
  payload: cartKey,
});

export const decrementQuantity = (cartKey) => ({
  type: DECREMENT_QUANTITY,
  payload: cartKey,
});

export const clearCart = () => ({
  type: CLEAR_CART,
});

export const closeCartModal = () => ({
  type: CLOSE_CART_MODAL,
});