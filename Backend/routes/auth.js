const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../model/User');

const router = express.Router();

router.post('/signup', async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);
  await User.create({ ...req.body, password: hashed });
  res.json({ success: true });
});

router.post('/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.json({ success: false });

  const match = await bcrypt.compare(req.body.password, user.password);
  if (!match) return res.json({ success: false });

  const token = jwt.sign({ id: user._id }, 'secretkey');
  res.json({ success: true, token });
});

module.exports = router;
