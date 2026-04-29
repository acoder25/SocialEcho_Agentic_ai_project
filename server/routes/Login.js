const express = require('express');
const router = express.Router();


router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Missing credentials' });
  }
  
  return res.status(200).json({ message: 'Login successful' });
});

module.exports = router;