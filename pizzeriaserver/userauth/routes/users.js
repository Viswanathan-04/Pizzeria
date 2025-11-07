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
router.post('/login', async function(req, res, next) {
  const user = await User.findOne({ emailId: req.body.emailId });
  
  if (!user) {
    const hashedPassword = await bcrypt.hash(req.body.password, parseInt(process.env.SALT));
    const accessToken = generateAccessToken({emailId: req.body.emailId});
    const newUser = new User({
      emailId: req.body.emailId,
      password: hashedPassword,
      recentOrder: [],
      cart: []
    });
    await newUser.save();
    return res.status(200).send({accessToken: accessToken});
  }
  else {
    if (await bcrypt.compare(req.body.password, user.password)) {
      const accessToken = generateAccessToken({emailId: req.body.emailId});
      return res.status(200).send({accessToken: accessToken, status: "Logged In"})
    }
    else {
      return res.status(401).send("Incorrect Email/Password");
    }
  }  
});

router.get('/profile', authenticateUser, (req, res) => {
  res.json({emailId: req.user.emailId});
});

router.get('/getorder', async function(req, res) {
  const user = await User.findOne({ emailId: req.query.emailId });
  if (user) {
    return res.send(user.recentOrder);
  }
  return res.status(404).send("No user details found")
})

router.get('*', function(req, res, next) {
  res.sendStatus(404);
});

module.exports = router;
