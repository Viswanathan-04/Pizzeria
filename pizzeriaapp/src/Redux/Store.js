import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './CartSlice';
import authReducer from './AuthSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
  },
});

export default store;
