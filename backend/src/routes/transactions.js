const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const { protect } = require('../middlewares/authMiddleware');

// ✅ Create transaction (auth protected)
router.post(
  '/',
  protect,
  [
    body('type').isIn(['income', 'expense']),
    body('amount').isNumeric()
  ],
  transactionController.createTransaction // no manual req.body.user
);

// ✅ Get transactions for logged-in user
router.get('/', protect, transactionController.getTransactions);

// ✅ Update/Delete transactions (ownership verified inside controller)
router.put('/:id', protect, transactionController.updateTransaction);
router.delete('/:id', protect, transactionController.deleteTransaction);

module.exports = router;
