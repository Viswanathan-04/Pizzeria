import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../Redux/CartSlice";
import axios from "axios";

function OrderPizza() {
    const [pizzas, setPizzas] = useState([]);
    const dispatch = useDispatch();

    const handleAddToCart = (pizza) => {
        dispatch(addToCart(pizza));
    }

    useEffect(() => {
        axios.get(`${process.env.REACT_APP_BASE_URL}/pizzas/getpizzas`)
        .then((response) => {
            setPizzas(response.data);
        })
        .catch((error) => {});
    }, []);
    
    return (
        <>
        {
            pizzas.length > 0 ? (
                <div className="container-md pizza-grid my-3 my-container">
                {
                    pizzas.map((pizza) => (
                        <div key={pizza._id} className="card px-3 py-2">
                            <div className="row">
                                <div className="col-md-3 my-auto d-flex flex-column gap-3 align-items-center">
                                    <p className="h5 text-center">{pizza.name}</p>
                                    <div style={{backgroundColor: pizza.type === 'veg' ? "green" : "#dc3545", width: "30px", height: "30px", borderRadius: "10%"}} className="container d-flex flex-column align-items-center justify-content-center m-auto">
                                        <div style={{backgroundColor: "white", width: "15px", height: "15px", borderRadius: "50%"}} ></div>
                                    </div>
                                    <p className="h5">₹{pizza.price.toFixed(2)}</p>
                                </div>
                                <div className="col-md-6 my-auto">
                                    <p>{pizza.description}</p>
                                    <p><span className="fw-bold">Ingredients : </span>{pizza.ingredients.join(", ").replace(/\b\w/g, l => l.toUpperCase())}</p>
                                    <p><span className="fw-bold">Toppings : </span>{pizza.topping.join(", ").replace(/\b\w/g, l => l.toUpperCase())}</p>
                                </div>
                                <div className="col-md-3 d-flex flex-column align-items-center">
                                    <img src={pizza.image} alt={pizza.name} style={{width: "100%", objectFit: "cover", borderRadius: "20px"}}></img>
                                    <button className="btn btn-warning mt-3 text-white" onClick={() => handleAddToCart(pizza)}>Add to Cart</button>
                                </div>
                            </div>
                        </div>
                    ))
                }
                </div>
            ) : (
                <div className="container-md text-center my-container">
                    <div className="card col w-50 mx-auto my-5 p-3 shadow">
                        <p className="h4 p-2 text-success animate">Server Error</p>
                        <p className="h4 p-2 text-success animate-1">Try again later !!</p>
                    </div>
                </div>
            )
        }
        </>
    );
}

export default OrderPizza;