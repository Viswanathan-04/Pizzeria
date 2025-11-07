import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: JSON.parse(localStorage.getItem("cart")) ?? []
};

const cartSlice = createSlice({
    name: "cart", 
    initialState,
    reducers : {
        addToCart: (state, action) => {
            const item = action.payload;
            const existing = state.items.find(i => {
                if (Array.isArray(i.topping) && Array.isArray(item.topping)) {
                    const sameName = i.name === item.name;
                    const toppingsA = [...i.topping].sort().join(',');
                    const toppingsB = [...item.topping].sort().join(',');
                    return sameName && toppingsA === toppingsB;
                }
                return i._id === item._id;
            });
            if (existing) {
                existing.quantity += 1;
                existing.totalPrice = existing.price * existing.quantity;
            }
            else {
                state.items.push({...item, quantity : 1, totalPrice : item.price})
            }
            
            localStorage.setItem("cart", JSON.stringify(state.items));
        },
        removeFromCart: (state, action) => {
            state.items = state.items.filter(i => i._id !== action.payload);
            localStorage.setItem("cart", JSON.stringify(state.items));
        },
        decreaseQuantity: (state, action) => {
            const item = state.items.find(i => i._id === action.payload);
            
            if (item) {
                if (item.quantity > 1) {
                    item.quantity -= 1;
                    item.totalPrice = item.price * item.quantity;
                }
                else state.items = state.items.filter(i => i._id !== action.payload);
            }
            localStorage.setItem("cart", JSON.stringify(state.items));
        },
        clearCart: (state) => {
            state.items = [];
            localStorage.setItem("cart", JSON.stringify(state.items));
        },
        updateCart: (state, action) => {
            state.items = action.payload;
            localStorage.setItem("cart", JSON.stringify(state.items));
        }
    }
});

export const { addToCart, removeFromCart, decreaseQuantity, clearCart, updateCart } = cartSlice.actions;
export default cartSlice.reducer;