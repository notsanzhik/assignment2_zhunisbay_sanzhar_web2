const express = require('express');
const app = express();

app.use(express.json());
app.get('/', (req, res) => {
  res.json({ data: { variant: 3, resource: 'recipes' } });
});

module.exports = app;