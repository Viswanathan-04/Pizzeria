import { useDispatch, useSelector } from "react-redux";
import { addToCart, clearCart, decreaseQuantity, removeFromCart } from "../Redux/CartSlice";
import { FaTrash } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";

function ShoppingCart() {
    const items = useSelector((state) => state.cart.items);
    const { isLoggedIn, emailId } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const cartTotal = items.reduce((acc, item) => acc + item.totalPrice, 0);
    const navigate = useNavigate();
    const [orderData, setData] = useState([]);
    const totalAmount = orderData.reduce((acc, item) => acc + item.totalPrice, 0);

    useEffect(() => {
        localStorage.getItem("cart");
    }, [])

    useEffect(() => {
        const emailId = localStorage.getItem("emailId"); 
        if (emailId) {
            axios.get(`${process.env.REACT_APP_BASE_URL}/users/getorder?emailId=${emailId}`)
            .then((response) => {
                setData(response.data);
            })
            .catch((error) => {
            });
        }
    }, [])

    const handleOrder = async () => {
        if (isLoggedIn !== 'true') {
            alert("Please Login to place order");
            navigate('/login');
            return;
        }
        if (items.length<=0) {
            alert("Your cart is empty. Please add some flavour to your cart");
            return;
        }

        try {
            await axios.post(`${process.env.REACT_APP_BASE_URL}/cart/checkout`, {
                items,
                emailId
            });
            dispatch(clearCart());
            navigate('/ordersuccess');
        } catch (error) {
            alert(error ?? "An error occurred during checkout.");
        }
    };


    return (
        <div className="container-md my-container">
            <p className="h3 text-success text-center m-2 p-4">Shopping Cart</p>
            <div className="row">
                <div className="col-lg-9">
                    {
                        items.length > 0 ? items.map((item) => (
                            <div key={item._id} className="card p-3 mb-1 me-1 px-5 w-100 mx-auto shadow">
                                <div className="row">
                                    <div className="col-md-4 my-auto text-center">
                                        <img src={item.image} className="rounded-4 w-75" alt={item.name}></img>
                                    </div>
                                    <div className="col-md-8 d-flex flex-column justify-content-around">
                                        <div className="row mx-0">
                                            <p className="text-center col-md-11 h5 p-2">{item.name}</p>
                                            <div style={{backgroundColor: item.type === 'veg' ? "green" : "#dc3545", width: "30px", height: "30px", borderRadius: "10%"}} className="container d-flex flex-column align-items-center justify-content-center m-auto">
                                                <div style={{backgroundColor: "white", width: "15px", height: "15px", borderRadius: "50%"}} ></div>
                                            </div>
                                        </div>
                                        <p className="fs-sm text-justify"><span className="fw-bold">Ingredients : </span>{item.ingredients.join(", ").replace(/\b\w/g, l => l.toUpperCase())}</p>
                                        <p className="fs-sm text-justify"><span className="fw-bold">Toppings : </span>{item.topping.join(", ").replace(/\b\w/g, l => l.toUpperCase())}</p>
                                        <div className="row mx-0">
                                            <div className="col-md-6 align-items-center my-auto">
                                                <div className="row ">
                                                    <button className="col-2 btn btn-danger fs-5" onClick={() => dispatch(decreaseQuantity(item._id))}>-</button>
                                                    <button className="col-2 btn btn-disabled fs-sm">{item.quantity}</button>
                                                    <button className="col-2 btn btn-danger fs-5" onClick={() => dispatch(addToCart(item))}>+</button>
                                                </div>
                                                </div>
                                            <div className="col-md-6 text-end my-auto">
                                                <div className="row">
                                                    <p className="col h6 my-3">₹{item.totalPrice.toFixed(2)}</p>
                                                    <button className="col-2 text-white btn btn-danger" onClick={() => dispatch(removeFromCart(item._id))}><FaTrash/></button>  
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )):
                        <div className="text-danger card shadow d-flex justify-content-around align-items-center text-center h-100 h5 py-5">Looks like you're missing out on a pizza party.<br></br>Start your order now!</div>
                    }
                </div>
                 <div className="col-lg-3">
                    <div className="col-md card shadow">
                        <div className="row">
                            <p className="col h6 m-2">Subtotal: </p>
                            <p className="col h6 m-2 text-end">₹ {cartTotal.toFixed(2)}</p>
                        </div>
                        <div className="row">
                            <p className="col fs-sm mx-2">Total Tax: </p>
                            <p className="col fs-sm mx-2 text-end">₹ {(cartTotal * 0.05).toFixed(2)}</p>
                        </div>
                        <div className="row">
                            <p className="col fs-sm my-0 mx-2">CGST: </p>
                            <p className="col fs-sm my-0 mx-2 text-end">₹ {(cartTotal * 0.025).toFixed(2)}</p>
                        </div>
                        <div className="row">
                            <p className="col fs-sm mx-2">SGST: </p>
                            <p className="col fs-sm mx-2 text-end">₹ {(cartTotal * 0.025).toFixed(2)}</p>
                        </div>
                        <div className="row">
                            <p className="col fs-5 mx-2">Total Amount: </p>
                            <p className="col fs-5 mx-2 text-end">₹ {(cartTotal + (cartTotal * 0.025) * 2).toFixed(2)}</p>
                        </div>
                        <div className="row px-3 pb-3 mx-2">
                            <button className="btn btn-success" onClick={handleOrder}>Place Order&nbsp; <FaCartShopping/></button>
                        </div>
                    </div>
                    {
                        (orderData.length>0) && (isLoggedIn === 'true') &&
                        <div className="card col mx-auto mt-2 p-2 shadow">
                            <p className="h4 p-2 text-success text-center">Recent Order</p>
                            <hr></hr>
                            {
                                orderData.length > 0 ? 
                                    orderData.map((item) => (
                                        <div key={item.name+item.quantity} className="p-2 w-100" onClick={() => {dispatch(addToCart(item))}}>
                                        <div className="row">
                                            <p className="col-8 h5 my-auto text-start">{item.name} ({item.quantity})</p>
                                            <p className="col-4 fs-sm my-auto text-end">₹{item.totalPrice.toFixed(2)}</p>
                                        </div>
                                    </div>
                                )) : <></>
                            }
                            <hr></hr>
                            <div className="row py-3 px-3">
                                <p className="col-6 h5 my-auto text-start">Total Amount : </p>
                                <p className="col-6 h5 my-auto text-start">₹{(totalAmount + totalAmount * 0.05).toFixed(2)}</p>
                            </div>
                        </div>
                    }
                </div>
            </div>
        </div>
    );
}

export default ShoppingCart;