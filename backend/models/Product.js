const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['Mens', 'Ladies', 'Children'],
    required: true,
  },
  type: {
    type: String,
    enum: ['Clothes', 'Sandals', 'Shoes'],
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  stock: {
    type: Number,
    required: true,
  },
});

module.exports = mongoose.model('Product', ProductSchema);
