const checkScope = (requiredScope) => (req, res, next) => {
  // RBAC permissions live in req.auth.permissions (array), not req.auth.scope (string)
  const permissions = req.auth?.permissions || [];

  if (!permissions.includes(requiredScope)) {
    return res.status(403).json({
      error: `Forbidden — required permission: ${requiredScope}`,
    });
  }
  next();
};

module.exports = { checkScope };