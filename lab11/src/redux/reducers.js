import { combineReducers } from "redux";
import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREMENT_QUANTITY,
  DECREMENT_QUANTITY,
  CLEAR_CART,
  CLOSE_CART_MODAL,
} from "./actions";

const initialCartState = {
  items: [],
  modalItem: null,   
};

const cartReducer = (state = initialCartState, action) => {
  switch (action.type) {
    case ADD_TO_CART: {
      const { device, quantity, packageType } = action.payload;
      const cartKey = `${device.id}-${packageType}`;
      const existingItem = state.items.find((item) => item.cartKey === cartKey);

      const updatedItems = existingItem
        ? state.items.map((item) =>
            item.cartKey === cartKey
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [
            ...state.items,
            {
              ...device,
              packageType,
              quantity,
              cartKey,
            },
          ];

      return {
        ...state,
        items: updatedItems,
        modalItem: { ...device, packageType, quantity },
      };
    }

    case CLOSE_CART_MODAL:
      return {
        ...state,
        modalItem: null,
      };

    case INCREMENT_QUANTITY:
      return {
        ...state,
        items: state.items.map((item) =>
          item.cartKey === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      };

    case DECREMENT_QUANTITY:
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.cartKey === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0),
      };

    case REMOVE_FROM_CART:
      return {
        ...state,
        items: state.items.filter((item) => item.cartKey !== action.payload),
      };

    case CLEAR_CART:
      return {
        ...state,
        items: [],
        modalItem: null,
      };

    default:
      return state;
  }
};

const rootReducer = combineReducers({
  cart: cartReducer,
});

export default rootReducer;