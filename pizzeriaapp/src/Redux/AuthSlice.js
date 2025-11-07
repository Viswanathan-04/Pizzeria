import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoggedIn: localStorage.getItem('isLoggedIn') === 'true' ? 'true' : 'false',
  emailId: localStorage.getItem("emailId") || "",
  token: localStorage.getItem("token") || null,
};


const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.isLoggedIn = 'true';
      state.emailId = action.payload.emailId;
      state.token = action.payload.token;

      localStorage.setItem("isLoggedIn", 'true');
      localStorage.setItem("emailId", action.payload.emailId);
      localStorage.setItem("token", action.payload.token);      
    },
    logout: (state) => {
      state.isLoggedIn = 'false';
      state.emailId = "";
      state.token = null;

      localStorage.setItem("isLoggedIn", 'false');
      localStorage.setItem("emailId", state.emailId);
      localStorage.setItem("token", state.token);
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;