var express = require('express');
var mongoose = require('mongoose');
var dotenv = require('dotenv');
var bcrypt = require('bcryptjs');
var jwt = require('jsonwebtoken');
var { generateAccessToken, authenticateUser } = require('./auth_middleware');

var router = express.Router();

dotenv.config({path: "../.env"});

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

/* GET users listing. */
router.post('/register', async function(req, res) {
  const user = await User.findOne({ emailId: req.body.emailId });
  
  if (!user) {
    const hashedPassword = await bcrypt.hash(req.body.password, parseInt(process.env.SALT));
    const accessToken = generateAccessToken({emailId: req.body.emailId});
    const newUser = new User({
      emailId: req.body.emailId,
      password: hashedPassword,
      fullName: req.body.fullName,
      address: req.body.address,
      recentOrder: [],
      cart: []
    });
    await newUser.save();
    return res.status(200).send({accessToken: accessToken, status: "Logged In", fullName: req.body.fullName});
  }
  else {
    return res.status(409).send("User already registered");
  }
})
router.post('/login', async function(req, res) {
  const user = await User.findOne({ emailId: req.body.emailId });
  
  if (!user) {
    return res.status(404).send("User not found")
  }
  else {
    if (await bcrypt.compare(req.body.password, user.password)) {
      const accessToken = generateAccessToken({emailId: req.body.emailId});
      return res.status(200).send({accessToken: accessToken, status: "Logged In", fullName: user.fullName})
    }
    else {
      return res.status(401).send("Incorrect Email/Password");
    }
  }  
});

router.get('/profile', authenticateUser, async (req, res) => {
  const user = await User.findOne({ emailId: req.user.emailId });

  if (!user) return res.sendStatus(404);

  res.status(200).json({
    emailId: user.emailId,
    fullName: user.fullName,
    address: user.address
  });
});


router.get('/getorder', async function(req, res) {
  const user = await User.findOne({ emailId: req.query.emailId });
  if (user) {
    return res.json({recentOrder: user.recentOrder, address: user.address});
  }
  return res.status(404).send("No user details found")
})

router.get('*', function(req, res, next) {
  res.sendStatus(404);
});

module.exports = router;
