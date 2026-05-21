require('dotenv').config();

const express = require('express');
const helmet  = require('helmet');
const cors    = require('cors');
const { auth } = require('express-openid-connect');

const accountsRouter = require('./routes/accounts');

const app  = express();
const PORT = process.env.PORT || 4000;

app.use(helmet());
app.use(express.json());

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,          
}));


app.use(auth({
  authRequired: false,         
  auth0Logout: true,
  secret: process.env.SESSION_SECRET,
  baseURL: 'http://localhost:4000',
  clientID: process.env.AUTH0_CLIENT_ID,
  clientSecret: process.env.AUTH0_CLIENT_SECRET, 
  issuerBaseURL: `https://${process.env.AUTH0_DOMAIN}`,
  authorizationParams: {
    response_type: 'code',     
    audience: process.env.API_AUDIENCE,
    scope: 'openid profile email read:accounts read:transactions write:accounts',
  },
  routes: {
    callback: '/callback',
    postLogoutRedirect: 'http://localhost:3000',
  },
}));


app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'bff' });
});


app.get('/', (req, res) => {
  if (req.oidc.isAuthenticated()) {
    return res.redirect('http://localhost:3000/dashboard');
  }
  res.json({ service: 'bff', status: 'ok' });
});

app.get('/me', (req, res) => {
  if (!req.oidc.isAuthenticated()) {
    return res.status(401).json({ authenticated: false });
  }
  res.json({
    authenticated: true,
    user: req.oidc.user,      
  });
});

app.get('/login', (req, res) => {
  res.oidc.login({ returnTo: '/post-login' });
});

app.get('/post-login', (req, res) => {
  if (!req.oidc.isAuthenticated()) {
    return res.redirect('/login');
  }
  res.redirect('http://localhost:3000/dashboard');
});

app.use('/api/accounts', accountsRouter);

app.get('/permissions', (req, res) => {
  if (!req.oidc.isAuthenticated()) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const { access_token } = req.oidc.accessToken;

  // Decode the token payload (no need to verify — BFF already did that via OIDC)
  const payload = JSON.parse(
    Buffer.from(access_token.split('.')[1], 'base64url').toString()
  );

  res.json({
    scopes: (payload.scope || '').split(' ').filter(Boolean),
    permissions: payload.permissions || [],
  });
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`✅ BFF running on http://localhost:${PORT}`);
});