const express        = require('express');
const axios          = require('axios');
const { requireAuth } = require('../middleware/requireAuth');

const router = express.Router();

// GET /api/accounts
router.get('/', requireAuth, async (req, res) => {
  try {
    const { access_token } = req.oidc.accessToken;
    const response = await axios.get(`${process.env.BACKEND_URL}/api/accounts`, {
      headers: { Authorization: `Bearer ${access_token}` },
    });
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: 'Failed' });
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
    res.status(err.response?.status || 500).json(err.response?.data || { error: 'Failed' });
  }
});

// POST /api/accounts/transfer
router.post('/transfer', requireAuth, async (req, res) => {
  try {
    const { access_token } = req.oidc.accessToken;
    const response = await axios.post(
      `${process.env.BACKEND_URL}/api/accounts/transfer`,
      req.body,
      { headers: { Authorization: `Bearer ${access_token}` } }
    );
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: 'Failed' });
  }
});

module.exports = router;