const express = require('express');
const controller = require('../controllers/recipes.controller');
const validate = require('../middleware/validate');
const { validateRecipe } = require('../models/recipes.model');
const router = express.Router();

router.get('/', controller.listRecipes);

router.get('/:id', controller.getRecipe);

router.post('/', validate(validateRecipe), controller.createRecipe);

module.exports = router;