const express = require('express');
const controller = require('../controllers/recipes.controller');
const validate = require('../middleware/validate');
const { validateRecipe } = require('../models/recipes.model');
const router = express.Router();

router.get('/', controller.listRecipes);

router.get('/:id', controller.getRecipe);

router.post('/', validate(validateRecipe), controller.createRecipe);

router.put('/:id', validate(validateRecipe), controller.replaceRecipe);
router.patch('/:id', validate(validateRecipe, true), controller.patchRecipe);

module.exports = router;