const Sale = require('../models/Sale');
const Product = require('../models/Product');
const mongoose = require('mongoose');

// @route   POST api/sales
// @desc    Create a sale
// @access  Private
exports.createSale = async (req, res) => {
  const { customerName, phone, items, paidAmount } = req.body;

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    let totalAmount = 0;
    const processedItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId).session(session);
      if (!product) {
        throw new Error(`Product with id ${item.productId} not found`);
      }
      if (product.stock < item.qty) {
        throw new Error(`Not enough stock for ${product.name}`);
      }

      product.stock -= item.qty;
      await product.save({ session });

      totalAmount += item.qty * product.price;
      processedItems.push({
        productId: item.productId,
        qty: item.qty,
        price: product.price,
      });
    }

    const baki = totalAmount - paidAmount;

    const newSale = new Sale({
      customerName,
      phone,
      items: processedItems,
      totalAmount,
      paidAmount,
      baki,
    });

    const sale = await newSale.save({ session });

    await session.commitTransaction();
    session.endSession();

    res.json(sale);
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    console.error(err.message);
    res.status(500).send(err.message || 'Server error');
  }
};

// @route   GET api/sales/credit
// @desc    Get all sales where baki > 0
// @access  Private
exports.getCreditSales = async (req, res) => {
  try {
    const sales = await Sale.find({ baki: { $gt: 0 } }).sort({ date: -1 });
    res.json(sales);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @route   PUT api/sales/:id
// @desc    Update a sale's paid amount
// @access  Private
exports.updateSalePayment = async (req, res) => {
  const { paidAmount } = req.body;

  try {
    let sale = await Sale.findById(req.params.id);

    if (!sale) {
      return res.status(404).json({ msg: 'Sale not found' });
    }

    sale.paidAmount = paidAmount;
    sale.baki = sale.totalAmount - sale.paidAmount;

    await sale.save();

    res.json(sale);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @route   GET api/sales
// @desc    Get all sales
// @access  Private
exports.getSales = async (req, res) => {
    try {
        const sales = await Sale.find().populate('items.productId', 'name').sort({ date: -1 });
        res.json(sales);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
