import { createSlice } from "@reduxjs/toolkit";

const token = await window.cookieStore.get("token");
const initialState = {
  isLoggedIn: localStorage.getItem('isLoggedIn') === 'true' ? 'true' : 'false',
  emailId: localStorage.getItem("emailId") || "",
  token: token?.value || "",
  fullName : localStorage.getItem("fullName") || "",
};


const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.isLoggedIn = 'true';
      state.emailId = action.payload.emailId;
      state.fullName = action.payload.fullName;
      state.token = action.payload.token;

      localStorage.setItem("isLoggedIn", 'true');
      localStorage.setItem("emailId", action.payload.emailId);
      localStorage.setItem("fullName", action.payload.fullName);
      window.cookieStore.set("token", action.payload.token);      
    },
    logout: (state) => {
      state.isLoggedIn = 'false';
      state.emailId = "";
      state.fullName = "";
      state.token = null;

      localStorage.setItem("isLoggedIn", 'false');
      localStorage.setItem("emailId", state.emailId);
      localStorage.setItem("fullName", state.fullName);
      window.cookieStore.set("token", state.token);
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;