import axios from "axios";
import { useEffect, useState } from "react";
import { FaCircleCheck } from "react-icons/fa6";

function OrderSuccess() {
    const [orderData, setData] = useState([]);
    const [address, setAddress] = useState("");
    const totalAmount = orderData.reduce((acc, item) => acc + item.totalPrice, 0);

    useEffect(() => {
        const emailId = localStorage.getItem("emailId"); 
        if (emailId) {
            axios.get(`${process.env.REACT_APP_BASE_URL}/users/getorder?emailId=${emailId}`)
            .then((response) => {
                setData(response.data.recentOrder);
                setAddress(response.data.address)
            })
            .catch((error) => {
            });
        }
    }, [])
    return (
        <div className="container-md text-center my-container">
            <div className="row justify-content-center">
                <div className="card col-md-3 m-1 mt-5 p-3 shadow">
                    <p className="h4 p-2 text-success">Order Placed</p>
                    <FaCircleCheck className="mx-auto fs-1 showandhide text-success"/>
                    <p className="animate h5 p-2 text-warning">The oven's fired up, Our chefs are handcrafting your delicious pizza masterpiece</p>
                    <p className="h4 p-2 text-success animate-1">Hang tight !!</p>
                </div>
                <div className="card col-md-3 m-1 mt-5 p-3 shadow">
                    <div className="row px-3 my-auto">
                        <p className="col-12 h4 pb-3 text-success my-auto text-center">Delivering to : </p>
                        <p className="col-12 h5 py-2 my-auto text-center">{address}</p>
                    </div>
                </div>
                </div>
            <div className="card col-md-6 mx-auto mt-3 p-3 shadow">
                <p className="h4 p-2 text-success">Order Summary</p>
                {
                    orderData.length > 0 ? 
                        orderData.map((item) => (
                        <div key={item._id} className="p-3 w-100">
                            <div className="row">
                                <p className="col-5 h5 my-auto text-start">{item.name} ({item.quantity})</p>
                                <p className="col-4 fs-sm my-auto">₹{item.totalPrice.toFixed(2)}</p>
                                <div style={{backgroundColor: item.type === 'veg' ? "green" : "#dc3545", width: "30px", height: "30px", borderRadius: "10%"}} className="container d-flex flex-column align-items-center justify-content-center my-auto me-0">
                                    <div style={{backgroundColor: "white", width: "12px", height: "12px", borderRadius: "50%"}} ></div>
                                </div>
                            </div>
                        </div>
                    )) : <></>
                }
                <div className="row p-3">
                    <p className="col-12 h5 my-auto text-center">Total Amount : ₹{(totalAmount + totalAmount * 0.05).toFixed(2)} (₹{totalAmount.toFixed(2)} + ₹{(totalAmount * 0.05).toFixed(2)})</p>
                </div>
            </div>
        </div>
    );
}

export default OrderSuccess;