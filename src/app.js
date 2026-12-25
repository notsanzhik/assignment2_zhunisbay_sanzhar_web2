const express = require('express');
const methodNotAllowed = require('./middleware/methodNotAllowed');
const app = express();

app.use(require('./middleware/requestId'));
app.use(require('./middleware/logger'));
app.use(express.json());

app.route('/')
  .head(methodNotAllowed('GET'))
  .get((req, res) => {
    res.json({
      data: {
        fullName: 'Zhunisbay Sanzhar',
        group: 'SE-2537',
        variant: 3,
        resource: 'recipes',
        endpoints: [
          { method: 'GET', path: '/' },
          { method: 'GET', path: '/api/recipes' },
          { method: 'POST', path: '/api/recipes' },
          { method: 'GET', path: '/api/recipes/:id' },
          { method: 'PUT', path: '/api/recipes/:id' },
          { method: 'PATCH', path: '/api/recipes/:id' },
          { method: 'DELETE', path: '/api/recipes/:id' }
        ]
      }
    });
  })
  .all(methodNotAllowed('GET'));

app.use('/api/recipes', require('./routes/recipes.routes'));
app.use(require('./middleware/notFound'));
app.use(require('./middleware/errorHandler'));

module.exports = app;