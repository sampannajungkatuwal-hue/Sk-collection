const express = require('express');
const router = express.Router();
const {
  createSale,
  getCreditSales,
  updateSalePayment,
  getSales,
} = require('../controllers/saleController');
const auth = require('../middleware/authMiddleware');

// @route   POST api/sales
// @desc    Create a sale
// @access  Private
router.post('/', auth, createSale);

// @route   GET api/sales/credit
// @desc    Get all sales where baki > 0
// @access  Private
router.get('/credit', auth, getCreditSales);

// @route   PUT api/sales/:id
// @desc    Update a sale's paid amount
// @access  Private
router.put('/:id', auth, updateSalePayment);

// @route   GET api/sales
// @desc    Get all sales
// @access  Private
router.get('/', auth, getSales);


module.exports = router;
