const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { User } = require('../models');

// GET /login
router.get('/', (req, res) => {
    console.log("sfsdfsdfs");

    if (req.session.userId) return res.redirect('/dashboard');
    res.render('auth/login', { title: 'Login', error: null });
});

// POST /login
router.post('/', async (req, res) => {
    try {
        console.log("tghgjgh");
        const { username, password } = req.body;
        const user = await User.findOne({ where: { username } });
        console.log("user", user);

        if (user && await bcrypt.compare(password, user.password)) {
            req.session.userId = user.id;
            req.session.username = user.username;
            res.redirect('/dashboard');
        } else {
            console.log("error");

            res.render('auth/login', { title: 'Login', error: 'Invalid credentials' });
        }
    } catch (err) {
        res.status(500).send('Login error: ' + err.message);
    }
});

module.exports = router;