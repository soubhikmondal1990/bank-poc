const express = require('express');
const axios   = require('axios');
const { requireAuth } = require('../middleware/requireAuth');

const router = express.Router();

// GET /api/accounts
router.get('/', requireAuth, async (req, res) => {
  try {
    // Token lives in the BFF session — React never has access to it
    const { access_token } = req.oidc.accessToken;

    const response = await axios.get(
      `${process.env.BACKEND_URL}/api/accounts`,
      { headers: { Authorization: `Bearer ${access_token}` } }
    );

    res.json(response.data);
  } catch (err) {
    const status = err.response?.status || 500;
    const data   = err.response?.data   || { error: 'Failed to fetch accounts' };
    res.status(status).json(data);
  }
});

// GET /api/accounts/:id/transactions
router.get('/:id/transactions', requireAuth, async (req, res) => {
  try {
    const { access_token } = req.oidc.accessToken;

    const response = await axios.get(
      `${process.env.BACKEND_URL}/api/accounts/${req.params.id}/transactions`,
      { headers: { Authorization: `Bearer ${access_token}` } }
    );

    res.json(response.data);
  } catch (err) {
    const status = err.response?.status || 500;
    const data   = err.response?.data   || { error: 'Failed to fetch transactions' };
    res.status(status).json(data);
  }
});

module.exports = router;
