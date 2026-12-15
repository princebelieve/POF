const express = require('express');
const Category = require('../models/Category');
const Product = require('../models/Product');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 }).select('name').lean();
    return res.json(categories.map(({ name }) => name));
  } catch (error) {
    return res.status(500).json({ message: 'Could not load categories.' });
  }
});

router.post('/', protect, adminOnly, async (req, res) => {
  const name = String(req.body.name || '').trim();
  if (!name || name.length > 80) return res.status(400).json({ message: 'Enter a category name of 1 to 80 characters.' });
  try {
    const category = await Category.create({ name });
    return res.status(201).json(category);
  } catch (error) {
    return res.status(error.code === 11000 ? 409 : 400).json({ message: error.code === 11000 ? 'That category already exists.' : 'Could not create the category.' });
  }
});

router.put('/:name', protect, adminOnly, async (req, res) => {
  const previousName = String(req.params.name || '').trim();
  const name = String(req.body.name || '').trim();
  if (!name || name.length > 80) return res.status(400).json({ message: 'Enter a category name of 1 to 80 characters.' });
  try {
    const current = await Category.findOne({ name: previousName });
    if (!current) return res.status(404).json({ message: 'Category not found.' });
    if (await Category.exists({ name, _id: { $ne: current._id } })) {
      return res.status(409).json({ message: 'That category name is already in use.' });
    }
    current.name = name;
    const category = await current.save();
    await Product.updateMany({ category: previousName }, { $set: { category: name } });
    return res.json(category);
  } catch (error) {
    return res.status(400).json({ message: error.message || 'Could not rename the category.' });
  }
});

router.delete('/:name', protect, adminOnly, async (req, res) => {
  const name = String(req.params.name || '').trim();
  try {
    if (await Product.exists({ category: name })) return res.status(409).json({ message: 'Move or delete products in this category before removing it.' });
    const category = await Category.findOneAndDelete({ name });
    if (!category) return res.status(404).json({ message: 'Category not found.' });
    return res.json({ deleted: true, name });
  } catch (error) {
    return res.status(500).json({ message: 'Could not remove the category.' });
  }
});

module.exports = router;
