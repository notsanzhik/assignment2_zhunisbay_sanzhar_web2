const express = require('express');
const controller = require('../controllers/recipes.controller');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');
const { validateRecipe } = require('../models/recipes.model');
const router = express.Router();

router.route('/')
  .head(methodNotAllowed('GET, POST'))
  .get(controller.listRecipes)
  .post(validate(validateRecipe), controller.createRecipe)
  .all(methodNotAllowed('GET, POST'));

router.route('/:id')
  .head(methodNotAllowed('GET, PUT, PATCH, DELETE'))
  .get(controller.getRecipe)
  .put(validate(validateRecipe), controller.replaceRecipe)
  .patch(validate(validateRecipe, true), controller.patchRecipe)
  .delete(controller.deleteRecipe)
  .all(methodNotAllowed('GET, PUT, PATCH, DELETE'));

module.exports = router;