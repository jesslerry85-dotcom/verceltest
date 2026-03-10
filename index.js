const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Home route
app.get('/', (req, res) => {
  res.render('index', {
    title: 'My Node + EJS App',
    message: 'Hello from Node.js & EJS on Vercel!',
    items: ['Fast', 'Simple', 'Deployed on Vercel'],
  });
});

// Start server (not used by Vercel, but handy locally)
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

module.exports = app;
