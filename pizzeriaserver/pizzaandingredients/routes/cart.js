var express = require('express');
var router = express.Router();
var mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  emailId: {
    type: String,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  fullName: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  recentOrder: {
    type: Array,
    default: []
  },
  cart: {
    type: Array,
    default: []
  }
});

const User = mongoose.model('users', userSchema);

/* GET cart listing. */
router.post('/checkout', async function(req, res) {
  try {
    const { emailId, items } = req.body;
    if (!emailId) return res.status(401).send("Please log in to continue");

    const user = await User.findOne({ emailId });
    if (!user) return res.status(404).send("User not found");

    const result = await User.findByIdAndUpdate(
      user._id,
      { $set: { recentOrder: items } },
      { new: true }
    );

    res.status(200).send("Data updated");
  } catch (err) {
    res.status(500).send("Something went wrong");
  }
});

router.get('/getcart', async function(req, res) {
  const user = await User.findOne({ emailId: req.query.emailId });
  if (user) {
    return res.send(user.cart);
  }
  return res.status(404).send("No user details found")
})

router.post('/setcart', async function(req, res) {
  const { emailId, cart } = req.body;
  if (!emailId) return res.status(401).send("Please log in to continue");

  const user = await User.findOne({ emailId });
  if (!user) return res.status(404).send("User not found");
  
  const result = await User.findOneAndUpdate(
    {emailId: emailId},
    { $set: { cart: cart } },
    { new: true }
  );
  return res.status(200).send(result);
})

router.get('*', function(req, res, next) {
  res.sendStatus(404);
});

module.exports = router;
