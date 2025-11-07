var express = require('express');
var router = express.Router();
var mongoose = require('mongoose');

const ingredientsSchema = mongoose.Schema({
    tname: String,
    price: Number,
    image: String,
});

const Ingredient = mongoose.model('ingredients', ingredientsSchema);

/* GET ingredients listing. */
router.get('/getingredients', async function(req, res, next) {
  const data = await Ingredient.find({});
  res.send(data);
});

router.get('*', function(req, res, next) {
  res.sendStatus(404);
})

module.exports = router;
