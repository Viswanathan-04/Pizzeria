var express = require('express');
var router = express.Router();
var mongoose = require('mongoose');

const pizzaSchema = mongoose.Schema({
    type: String,
    price: Number,
    name: String,
    image: String,
    description: String,
    ingredients: [String],
    topping: [String]
});

const Pizza = mongoose.model('pizzas', pizzaSchema);

/* GET pizzas listing. */
router.get('/getpizzas', async function(req, res, next) {
  const data = await Pizza.find({});
  res.send(data);
});

router.get('/getpizza/:pizzaid', async function (req, res) {
    const data = await Pizza.findById(req.params.pizzaid);
    res.send(data);
});

router.get('*', function(req, res, next) {
  res.sendStatus(404);
});

module.exports = router;
