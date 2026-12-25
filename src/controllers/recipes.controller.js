const model = require('../models/recipes.model');

async function listRecipes(req, res) {
  const query = req.query.difficulty;
  const difficulty = Array.isArray(query) ? query[0] : query;
  const data = await model.listRecipes(difficulty);
  res.json({ count: data.length, data });
}

async function getRecipe(req, res) {
  const recipe = await model.getRecipeById(req.params.id);
  if (!recipe) {
    return res.status(404).json({
      error: { status: 404, message: 'Recipe not found' }
    });
  }
  res.json({ data: recipe });
}

async function createRecipe(req, res) {
  const recipe = await model.createRecipe(req.validatedBody);
  res.status(201).set('Location', `${req.baseUrl}/${recipe.id}`).json({ data: recipe });
}

async function updateRecipe(req, res, partial) {
  const recipe = await model.updateRecipe(req.params.id, req.validatedBody, partial);
  if (!recipe) {
    return res.status(404).json({ error: { status: 404, message: 'Recipe not found' } });
  }
  res.json({ data: recipe });
}

async function replaceRecipe(req, res) {
  return updateRecipe(req, res, false);
}

async function patchRecipe(req, res) {
  return updateRecipe(req, res, true);
}

async function deleteRecipe(req, res) {
  const deleted = await model.deleteRecipe(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: { status: 404, message: 'Recipe not found' } });
  }
  res.status(204).end();
}

module.exports = { listRecipes, getRecipe, createRecipe, replaceRecipe, patchRecipe, deleteRecipe };