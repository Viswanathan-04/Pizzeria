import axios from "axios";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { loginSuccess, logout } from "../Redux/AuthSlice";
import { updateCart, clearCart } from "../Redux/CartSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isLoggedIn, emailId, fullName } = useSelector((state) => state.auth);
  const items = useSelector((state) => state.cart.items);
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");

  const handleLogout = () => {    
      axios.post(`${process.env.REACT_APP_BASE_URL}/cart/setcart`, {
        emailId: emailId,
        cart: items
      })
      .then((response) => {
        if (response.status === 200){
          dispatch(logout());
          dispatch(clearCart());
        }
      })
  }

  const handleLogin = async (event) => {
    event.preventDefault();
    if (!email || !password) return;

    try {
        
      const response = await axios.post(`${process.env.REACT_APP_BASE_URL}/users/login`, {
        emailId: email,
        password: password,
      });

      const token = response.data.accessToken;

      dispatch(
        loginSuccess({
          emailId: email,
          token,
          fullName: response.data.fullName
        })
      );
      console.log(items.length);
      
      const emailId = localStorage.getItem("emailId"); 
      if (emailId && items.length <= 0) {
          axios.get(`${process.env.REACT_APP_BASE_URL}/cart/getcart?emailId=${emailId}`)
          .then((response) => {
              dispatch(updateCart(response.data));
          })
          .catch((error) => {
          });
      }
      
      navigate("/cart");
    } catch (error) {
      await window.cookieStore.set("token", null);
      alert(error.response?.data || "Login failed");
    }
  };

  return isLoggedIn === 'false' ? (
    <div className="container-md text-center my-container">
      <div className="card col-md w-50 mx-auto m-5 pb-5 shadow">
        <p className="h4 p-3 m-2 text-warning">User Login</p>
        <form className="d-flex flex-column align-items-center gap-4">
          <div className="text-start">
            <label htmlFor="emailid" className="col-md-12 my-1">Email ID</label>
            <input type="email" placeholder="Enter your Email ID" id="emailid" value={email} className="col-md-12 p-2 rounded-4 border-1" onChange={(e) => setEmail(e.target.value)}/>
          </div>
          <div className="text-start">
            <label htmlFor="password" className="col-md-12 my-1"> Password </label>
            <input type="password" placeholder="Enter your Password" id="password" value={password} className="col-md-12 p-2 rounded-4 border-1" onChange={(e) => setPass(e.target.value)} />
          </div>
          <button className="btn btn-success px-5" onClick={handleLogin}>Login</button>
          <p>Don't have an account? <Link to="/register" className="text-decoration-none text-warning p-0 m-0">Sign Up</Link></p>
        </form>
      </div>
    </div>
  ) : (
    <div className="container-md text-center my-container">
      <div className="card col w-50 mx-auto my-5 p-3 shadow">
        <img className="rounded-circle bg-dark mx-auto" alt="User Logo" style={{width: "150px"}} src="https://img.freepik.com/premium-vector/happy-man-profile-account-character_24877-83087.jpg?semt=ais_hybrid&w=740&q=80"></img>
        <p className="h4 p-2">Logged in as </p>
        <p className="h5 p-2 text-success">{fullName}</p>
        <p className="h4 p-2">Your next delicious pizza is just a click away!</p>
        <button className="btn btn-success w-25 mx-auto p-2" onClick={() => {navigate('/order', { replace: true })}}>Order Pizza</button>
      </div>
      <div className="card col w-50 mx-auto my-5 p-3 shadow">
        <p className="h4 p-2 m-2 mt-2">Time to cool off the oven? Sign out here!</p>
        <button className="btn btn-danger w-25 mx-auto m-2 p-2" onClick={handleLogout}>Sign Out</button>
      </div>
    </div>
  );
}

export default Login;
