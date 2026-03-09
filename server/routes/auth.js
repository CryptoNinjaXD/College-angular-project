const express = require('express');
const router = express.Router();
const User = require('../models/User');

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, userType, university, company } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists with this email' });
    }

    const userData = { name, email, password, userType };

    if (userType === 'employee') {
      userData.university = university;
    } else {
      userData.company = company;
    }

    const user = await User.create(userData);

    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
      userType: user.userType,
      university: user.university,
      company: user.company,
    };

    res.status(201).json({ user: userResponse });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    if (user.password !== password) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
      userType: user.userType,
      role: user.role || 'user',
      university: user.university,
      company: user.company,
      skills: user.skills,
      rating: user.rating,
      completedJobs: user.completedJobs,
      verified: user.verified,
      totalHired: user.totalHired,
    };

    res.json({ user: userResponse });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Failed to login' });
  }
});

module.exports = router;
