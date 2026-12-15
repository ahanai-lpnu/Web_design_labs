import {
  legacy_createStore as createStore,
  applyMiddleware,
  compose,
} from "redux";
import rootReducer from "./reducers";
import { cartStorageMiddleware, loadCartFromStorage } from "./middleware";

const composeEnhancers =
  window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const preloadedState = loadCartFromStorage();

const store = createStore(
  rootReducer,
  preloadedState,
  composeEnhancers(applyMiddleware(cartStorageMiddleware))
);

export default store;