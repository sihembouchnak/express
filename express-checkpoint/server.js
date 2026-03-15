const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Set EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files (CSS, images)
app.use(express.static(path.join(__dirname, 'public')));

// Custom middleware for business hours (Mon-Fri, 9h-17h)
app.use((req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 1=Mon, ..., 6=Sat
  const hour = now.getHours();
  if (day === 0 || day === 6 || hour < 9 || hour >= 17) {
    return res.render('error');
  }
  next();
});

// Routes
app.get('/', (req, res) => {
  res.render('home');
});

app.get('/services', (req, res) => {
  res.render('services');
});

app.get('/contact', (req, res) => {
  res.render('contact');
});

// 404 fallback (but time-checked already)
app.use((req, res) => {
  res.status(404).render('error');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
  console.log('Business hours: Mon-Fri 9h-17h');
});
