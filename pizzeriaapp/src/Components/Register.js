import axios from "axios";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { loginSuccess } from "../Redux/AuthSlice";
import { updateCart } from "../Redux/CartSlice";

function Register() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const items = useSelector((state) => state.cart.items);

    const [email, setEmail] = useState("");
    const [password, setPass] = useState("");
    const [fullName, setFullName] = useState("");
    const [address, setAddress] = useState("");

    const handleRegister = async(event) => {
        event.preventDefault();
        if (!email || !password || !fullName || !address) return;   
        try {
            
        const response = await axios.post(`${process.env.REACT_APP_BASE_URL}/users/register`, {
            emailId: email,
            password: password,
            fullName: fullName,
            address: address
        });

        const token = response.data.accessToken;

        dispatch(
            loginSuccess({
            emailId: email,
            token,
            fullName: fullName
            })
        );
        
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
        alert(error.response?.data || "User Registration failed");
        }
    };

    return (
        <div className="container-md text-center my-container">
            <div className="card col-md w-50 mx-auto m-5 pb-5 shadow">
                <p className="h4 p-3 m-2 text-warning">User Registration</p>
                <form className="d-flex flex-column align-items-center gap-4">
                    <div className="text-start">
                        <label htmlFor="emailid" className="col-md-12">Email ID</label>
                        <input type="email" placeholder="Enter your Email ID" id="emailid" value={email} className="col-md-12 p-2 rounded-4 border-1" onChange={(e) => setEmail(e.target.value)}/>
                    </div>
                    <div className="text-start">
                        <label htmlFor="password" className="col-md-12"> Password </label>
                        <input type="password" placeholder="Enter your Password" id="password" value={password} className="col-md-12 p-2 rounded-4 border-1" onChange={(e) => setPass(e.target.value)} />
                    </div>
                    <div className="text-start">
                        <label htmlFor="fullName" className="col-md-12"> Full Name </label>
                        <input type="text" placeholder="Enter your Full Name" id="fullName" value={fullName} className="col-md-12 p-2 rounded-4 border-1" onChange={(e) => setFullName(e.target.value)} />
                    </div>
                    <div className="text-start">
                        <label htmlFor="address" className="col-md-12"> Address </label>
                        <input type="text" placeholder="Enter your Address" id="address" value={address} className="col-md-12 p-2 rounded-4 border-1" onChange={(e) => setAddress(e.target.value)} />
                    </div>
                    <button className="btn btn-success px-5" onClick={handleRegister}>Register</button>
                    <p>Already have an account? <Link to="/login" className="text-decoration-none text-warning p-0 m-0">Login</Link></p>
                </form>
            </div>
        </div>
    );
}

export default Register;