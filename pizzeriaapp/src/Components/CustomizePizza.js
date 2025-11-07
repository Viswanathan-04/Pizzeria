import axios from "axios";
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from 'react-redux';
import {updateCart } from "../Redux/CartSlice";

function CustomizePizza() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [ingredients, setIngredients] = useState([]);
  const [addon, setAddon] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [cart, setCart] = useState(items);
  const [selectedPizza, setSelectedPizza] = useState(null);

  useEffect(() => {
    const total = ingredients
      .filter((item) => addon.includes(item.tname))
      .reduce((sum, item) => sum + item.price, 0);
    setTotalPrice(total);
  }, [addon, ingredients]);

  function addItem(ingredient) {
    setAddon((prevAddons) => {
      const exists = prevAddons.includes(ingredient.tname);
      return exists
        ? prevAddons.filter((name) => name !== ingredient.tname)
        : [...prevAddons, ingredient.tname];
    });
  }

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BASE_URL}/ingredients/getingredients`)
      .then((response) => {
        setIngredients(response.data);
      })
      .catch((error) => {});
  }, []);

  const handleBuild = () => {
    if (!selectedPizza) {
      alert("Please select a pizza from your cart!");
      return;
    }

    if (addon.length <= 0) {
      alert("Please select at least one topping!");
      return;
    }
    const updatedPizza = {
      ...selectedPizza,
      type: addon.some((name) => name === "Pepperoni" || name === "Chicken") ?  "nonveg" : "veg",
      topping: [...selectedPizza.topping, ...addon],
      price: selectedPizza.price + totalPrice,
    };

    updatedPizza.totalPrice = updatedPizza.price * updatedPizza.quantity;

    const updatedCart = cart.map(item =>
      item._id === updatedPizza._id ? updatedPizza : item
    );

    setAddon([]);
    setTotalPrice(0);

    setCart(updatedCart);
    dispatch(updateCart(updatedCart));
    alert("Toppings were added to the Selected Pizza");
    navigate('/cart');
  };


  return (
    <>
      {ingredients.length > 0 ? (
        <div className="container-md">
          <p className="text-center p-2"> Pizzeria now gives you the option to customize your selected pizza. Choose a pizza from your cart and customize it with toppings!</p>

          <div className="text-center my-3">
            <label className="fw-bold me-2">Select a Pizza:</label>
            <select value={selectedPizza?._id || ""} onChange={(e) => { const selected = cart.find((item) => item._id === e.target.value); setSelectedPizza(selected); setAddon(selected?.addons || []); }} className="form-select w-50 mx-auto" >
              <option value="" key="">-- Choose from your cart --</option>
              {cart.map((pizza) => (
                <option key={pizza._id} value={pizza._id}>
                  {pizza.name} (₹{pizza.price.toFixed(2)})
                </option>
              ))}
            </select>
          </div>

          <table className="table table-striped mx-auto w-75">
            <tbody>
              {ingredients.map((ingredient) => (
                <tr key={ingredient._id} style={{ lineHeight: "80px" }}>
                  <td>
                    <img src={ingredient.image} style={{ width: "90px" }} alt={ingredient.tname}/>
                  </td>
                  <td className="fw-bold text-start">
                    {ingredient.tname} - ₹{ingredient.price.toFixed(2)}
                  </td>
                  <td>
                    <input type="checkbox" id={`add_${ingredient._id}`} className="m-2" checked={addon.includes(ingredient.tname) || (selectedPizza && selectedPizza.topping.includes(ingredient.tname))} disabled = {selectedPizza && selectedPizza.topping.includes(ingredient.tname)} onChange={() => addItem(ingredient)}/>
                    <label htmlFor={`add_${ingredient._id}`} className="text-warning"> Add </label>
                  </td>
                </tr>
              ))}
              <tr>
                <td colSpan={3}>
                  <p className="h4" style={{ color: "navy" }}>
                    Total Toppings Cost: ₹{totalPrice.toFixed(2)}
                  </p>
                  <div className="container-md d-flex justify-content-center">
                    <button className="btn btn-dark text-warning border-warning mx-auto" onClick={handleBuild}> Add to Selected Pizza </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <div className="container-md text-center my-container">
          <div className="card col w-50 mx-auto my-5 p-3 shadow">
            <p className="h4 p-2 text-success animate">Server Error</p>
            <p className="h4 p-2 text-success animate-1">Try again later !!</p>
          </div>
        </div>
      )}
    </>
  );
}

export default CustomizePizza;
