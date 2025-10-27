const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const path = require('path');
require('dotenv').config();

const { sequelize } = require('./models');
const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard');
const employeeRoutes = require('./routes/employees');
const assetRoutes = require('./routes/assets');
const categoryRoutes = require('./routes/categories');
const stockRoutes = require('./routes/stock');
const issueRoutes = require('./routes/issue');
const returnRoutes = require('./routes/return');
const scrapRoutes = require('./routes/scrap');
const historyRoutes = require('./routes/history');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Session
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 },  // 1 day
}));

// Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Auth Middleware
const requireAuth = (req, res, next) => {
  if (req.session.userId) return next();
  res.redirect('/login');
};

// Routes
app.use('/login', authRoutes);
app.use('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/login'));
});
app.use('/dashboard', requireAuth, dashboardRoutes);
app.use('/employees', requireAuth, employeeRoutes);
app.use('/assets', requireAuth, assetRoutes);
app.use('/categories', requireAuth, categoryRoutes);
app.use('/stock', requireAuth, stockRoutes);
app.use('/issue', requireAuth, issueRoutes);
app.use('/return', requireAuth, returnRoutes);
app.use('/scrap', requireAuth, scrapRoutes);
app.use('/history', requireAuth, historyRoutes);

// Home redirect to login
app.get('/', (req, res) => res.redirect('/login'));

// 404
app.use((req, res) => res.status(404).render('404', { title: 'Not Found' }));  // Add 404.pug if needed

// Start
sequelize.authenticate().then(() => {
  console.log('Connected to PostgreSQL');
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}).catch(err => console.error('DB connection error:', err));