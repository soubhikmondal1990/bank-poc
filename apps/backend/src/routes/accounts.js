const express = require('express');
const { checkJwt } = require('../middleware/auth');

const router = express.Router();

const accounts = [
  { id: 'acc-001', type: 'Chequing', balance: 4250.75, currency: 'CAD' },
  { id: 'acc-002', type: 'Savings',  balance: 12800.00, currency: 'CAD' },
];

const transactions = {
  'acc-001': [
    { id: 'txn-1', date: '2025-05-18', description: 'Grocery Store',    amount: -85.40  },
    { id: 'txn-2', date: '2025-05-17', description: 'Payroll Deposit',  amount: 2100.00 },
    { id: 'txn-3', date: '2025-05-15', description: 'Netflix',          amount: -17.99  },
  ],
  'acc-002': [
    { id: 'txn-4', date: '2025-05-10', description: 'Transfer In',      amount: 500.00  },
    { id: 'txn-5', date: '2025-05-01', description: 'Interest Earned',  amount: 12.34   },
  ],
};

router.get('/', checkJwt, (req, res) => {
  res.json({
    userId: req.auth.sub,
    accounts,
  });
});

router.get('/:id/transactions', checkJwt, (req, res) => {
  const txns = transactions[req.params.id];

  if (!txns) {
    return res.status(404).json({ error: 'Account not found' });
  }

  res.json({
    accountId: req.params.id,
    transactions: txns,
  });
});

module.exports = router;
