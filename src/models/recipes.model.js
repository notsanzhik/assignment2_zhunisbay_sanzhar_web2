const { readFile, writeFile, rename } = require('node:fs/promises');
const { randomUUID } = require('node:crypto');
const { join } = require('node:path');

const dataFile = join(__dirname, '..', '..', 'data', 'recipes.json');

async function listRecipes(difficulty) {
  const recipes = JSON.parse(await readFile(dataFile, 'utf8'));
  if (difficulty === undefined) return recipes;

  return recipes.filter(recipe =>
    recipe.difficulty.toLowerCase() === difficulty.toLowerCase()
  );
}

async function getRecipeById(id) {
  const recipes = await listRecipes();
  return recipes.find(recipe => recipe.id === id);
}

const rules = {
  name: [value => typeof value === 'string', 'name must be a string'],
  difficulty: [
    value => ['easy', 'medium', 'hard'].includes(value),
    'difficulty must be one of: easy, medium, hard'
  ],
  cuisine: [value => typeof value === 'string', 'cuisine must be a string'],
  cookingTime: [
    value => Number.isInteger(value) && value > 0,
    'cookingTime must be a positive integer'
  ]
};

function validateRecipe(body, partial = false) {
  const fields = {};
  const details = [];
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { fields, details: ['Request body must be a JSON object'] };
  }

  for (const [field, [valid, message]] of Object.entries(rules)) {
    if (Object.hasOwn(body, field)) {
      if (valid(body[field])) fields[field] = body[field];
      else details.push(message);
    } else if (!partial && (field === 'name' || field === 'difficulty')) {
      details.push(`${field} is required`);
    }
  }
  return { fields, details };
}

let pendingWrite = Promise.resolve();

async function changeRecipes(change) {
  const operation = pendingWrite.then(async () => {
    const recipes = await listRecipes();
    const result = change(recipes);
    if (result === null) return null;
    const tempFile = `${dataFile}.tmp`;
    await writeFile(tempFile, `${JSON.stringify(recipes, null, 2)}\n`, 'utf8');
    await rename(tempFile, dataFile);
    return result;
  });
  pendingWrite = operation.catch(() => {});
  return operation;
}

async function createRecipe(fields) {
  const now = new Date().toISOString();
  const recipe = { id: randomUUID(), ...fields, createdAt: now, updatedAt: now };
  return changeRecipes(recipes => {
    recipes.push(recipe);
    return recipe;
  });
}

async function updateRecipe(id, fields, partial) {
  return changeRecipes(recipes => {
    const index = recipes.findIndex(recipe => recipe.id === id);
    if (index === -1) return null;

    const current = recipes[index];
    const base = partial ? current : { id: current.id, createdAt: current.createdAt };
    const updated = { ...base, ...fields, updatedAt: new Date().toISOString() };
    recipes[index] = updated;
    return updated;
  });
}

async function deleteRecipe(id) {
  return changeRecipes(recipes => {
    const index = recipes.findIndex(recipe => recipe.id === id);
    if (index === -1) return null;
    recipes.splice(index, 1);
    return true;
  });
}

module.exports = { listRecipes, getRecipeById, validateRecipe, createRecipe, updateRecipe, deleteRecipe };