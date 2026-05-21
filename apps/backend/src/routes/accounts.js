const express    = require('express');
const { checkJwt }   = require('../middleware/auth');
const { checkScope } = require('../middleware/checkScope');

const router = express.Router();

const accounts = [
  { id: 'acc-001', type: 'Chequing', balance: 4250.75, currency: 'CAD' },
  { id: 'acc-002', type: 'Savings',  balance: 12800.00, currency: 'CAD' },
];

const transactions = {
  'acc-001': [
    { id: 'txn-1', date: '2025-05-18', description: 'Grocery Store',   amount: -85.40  },
    { id: 'txn-2', date: '2025-05-17', description: 'Payroll Deposit', amount: 2100.00 },
    { id: 'txn-3', date: '2025-05-15', description: 'Netflix',         amount: -17.99  },
  ],
  'acc-002': [
    { id: 'txn-4', date: '2025-05-10', description: 'Transfer In',     amount: 500.00  },
    { id: 'txn-5', date: '2025-05-01', description: 'Interest Earned', amount: 12.34   },
  ],
};

// GET /api/accounts — requires read:accounts
router.get('/', checkJwt, checkScope('read:accounts'), (req, res) => {
  res.json({ userId: req.auth.sub, accounts });
});

// GET /api/accounts/:id/transactions — requires read:transactions
router.get('/:id/transactions', checkJwt, checkScope('read:transactions'), (req, res) => {
  const txns = transactions[req.params.id];
  if (!txns) return res.status(404).json({ error: 'Account not found' });
  res.json({ accountId: req.params.id, transactions: txns });
});

// POST /api/accounts/transfer — requires write:accounts
router.post('/transfer', checkJwt, checkScope('write:accounts'), (req, res) => {
  const { fromAccountId, toAccountId, amount } = req.body;

  if (!fromAccountId || !toAccountId || !amount || amount <= 0) {
    return res.status(400).json({ error: 'Invalid transfer request' });
  }

  // Mock transfer — in real app this would be a DB transaction
  res.json({
    success: true,
    message: `Transferred CAD ${amount} from ${fromAccountId} to ${toAccountId}`,
    referenceId: `REF-${Date.now()}`,
  });
});

module.exports = router;