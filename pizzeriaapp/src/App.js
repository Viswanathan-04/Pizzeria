import axios from "axios";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { useEffect } from "react";
import { loginSuccess, logout } from "./Redux/AuthSlice";
import { useDispatch } from "react-redux";

import Home from "./Components/Home";
import OrderPizza from "./Components/OrderPizza";
import BuildYourPizza from "./Components/BuildYourPizza";
import ShoppingCart from "./Components/ShoppingCart";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Login from "./Components/Login";
import OrderSuccess from "./Components/OrderSuccess";
import CustomizePizza from "./Components/CustomizePizza";
import Register from "./Components/Register";

function App() {
  const dispatch = useDispatch();
  
  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const token = await window.cookieStore.get("token");
        if (!token) return;

        const loggedIn = localStorage.getItem("isLoggedIn");
        if (loggedIn === 'false') return;

        axios.get(`${process.env.REACT_APP_BASE_URL}/users/profile`, {
          headers: { Authorization: `Bearer ${token.value}` },
        }).then((response) => {                  
          response.status === 200 ? 
          loggedIn && dispatch(
            loginSuccess({
              emailId: response.data.emailId,
              token: token.value,
              fullName: response.data.fullName
            })
          )
          : 
          dispatch(logout());
        })
        .catch((error) => {
          dispatch(logout());
        });
                
      } catch (error) {}
    };
    checkLoginStatus();
  }, [dispatch]);

  return (
    <div className="App bg-light">
      <Router>
        <Header/>
        <Routes>
          <Route index element={<Home/>} />
          <Route path="/" element={<Home/>} />
          <Route path="/order" element={<OrderPizza/>} />
          <Route path="/customize" element={<BuildYourPizza/>} />
          <Route path="/custom" element={<CustomizePizza/>} />
          <Route path="/cart" element={<ShoppingCart/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/ordersuccess" element={<OrderSuccess/>} />
        </Routes>
        <Footer/>
      </Router>
    </div>
  );
}

export default App;
