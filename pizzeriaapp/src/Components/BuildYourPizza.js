import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../Redux/CartSlice";
import { useNavigate } from "react-router-dom";

function BuildYourPizza() {
  const [ingredients, setIngredients] = useState([]);
  const [addon, setAddon] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [pizzaName, setPizzaName] = useState("");
  const dispatch = useDispatch();
  const navigator = useNavigate();

  function addItem(ingredient) {
    setAddon((prevAddons) => {
      const exists = prevAddons.includes(ingredient.tname);
      return exists
        ? prevAddons.filter((name) => name !== ingredient.tname)
        : [...prevAddons, ingredient.tname];
    });
  }

  useEffect(() => {
    const total = ingredients
      .filter((item) => addon.includes(item.tname))
      .reduce((sum, item) => sum + item.price, 0);
    setTotalPrice(total);
  }, [addon, ingredients]);

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BASE_URL}/ingredients/getingredients`)
      .then((response) => {
        setIngredients(response.data);
      })
      .catch((error) => {});
  }, []);

  const handleBuild = () => {
    if (addon.length<=0) return;
    const newPizzaName = pizzaName.length>0 ? pizzaName : "Customized Pizza";
    
    const data = {
      "_id" : Math.random().toString(36).slice(2),
      "type": addon.some((name) => name === "Pepperoni" || name === "Chicken") ?  "nonveg" : "veg",
      "price": totalPrice + 100,
      "name": newPizzaName,
      "image": "https://www.shutterstock.com/shutterstock/photos/2517655615/display_1500/stock-photo-delicious-peperoni-pizza-photo-top-view-on-a-white-background-the-photo-is-suitable-for-the-menu-2517655615.jpg",
      "description": "",
      "ingredients": [
        "dough/flour",
        "pizza saucce",
        "pizza sauce seasoning",
        "cheese"
      ],
      "topping": addon
    }
    
    dispatch(addToCart(data));
    navigator("/cart");
  }

  return (<>
      {
        ingredients.length > 0 ?
          <div className="container-md ">
            <p className="text-center p-2">
              Pizzeria now gives you the option to build your own pizza. Customize your
              pizza by choosing ingredients from the list below.
            </p>
            <div className="text-center">
              <input type="text" className="w-50 border-warning text-center mb-2 py-2 rounded-2" placeholder="Name your Pizza" value={pizzaName.replace(/(^|\s)[a-z]/gi, l => l.toUpperCase())} onChange={(event) => setPizzaName(event.target.value)}/>
            </div>
            <table className="table table-striped mx-auto w-75">
              <tbody>
                <tr>
                  <td>
                    <img src="https://www.shutterstock.com/shutterstock/photos/2504008793/display_1500/stock-photo-top-down-view-of-spreading-tomato-sauce-on-pizza-dough-with-a-spoon-2504008793.jpg" style={{ width: "90px" }} alt="Basic Ingredients" />
                  </td>
                  <td className="fw-bold text-start">
                    Pizza Base & Sauces - ₹{(100).toFixed(2)}
                  </td>
                  <td>
                    <input type="checkbox" id={`add_basics`} className="m-2" disabled={true} checked={true}/>
                    <label htmlFor={`add_basics`} className="text-warning">Add</label>
                  </td>
                </tr>
                {
                    ingredients.map((ingredient) => (
                    <tr key={ingredient._id} style={{ lineHeight: "80px" }}>
                        <td>
                          <img src={ingredient.image} style={{ width: "90px" }} alt={ingredient.tname} />
                        </td>
                        <td className="fw-bold text-start">
                          {ingredient.tname} - ₹{ingredient.price.toFixed(2)}
                        </td>
                        <td>
                          <input type="checkbox" id={`add_${ingredient._id}`} className="m-2" onChange={() => addItem(ingredient)}/>
                          <label htmlFor={`add_${ingredient._id}`} className="text-warning">Add</label>
                        </td>
                    </tr>
                    ))
                }
                <tr>
                  <td colSpan={3}>
                    <p style={{ color: "navy" }} className="text-center py-2 h4">Total Cost : ₹{(totalPrice + 100).toFixed(2)}</p>
                    <div className="container-md d-flex justify-content-center">
                      <button className="btn btn-dark text-warning border-warning mx-auto" onClick={() => {handleBuild()}}>Build Your Pizza</button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          :
          <div className="container-md text-center my-container">
              <div className="card col w-50 mx-auto my-5 p-3 shadow">
                  <p className="h4 p-2 text-success animate">Server Error</p>
                  <p className="h4 p-2 text-success animate-1">Try again later !!</p>
              </div>
          </div>
      }
    </>
  );
}

export default BuildYourPizza;
