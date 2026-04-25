app.use(express.static('public'));
const express = require('express');
const app = express();

app.use(express.static('public'));

app.get('/', (req, res) => {
  res.send('Welcome to the Siffrum Landing Webpage!');
});

app.get('/jobs', (req, res) => {
  res.json({ jobs: ['data scientist', 'frontend-developer', 'backend-developer'] });
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
v

  

 