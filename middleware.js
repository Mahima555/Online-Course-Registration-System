exports.wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
exports.requireLogin = (req, res, next) => {
  if (!req.session.user) {
    req.session.flash = { type: 'error', msg: 'Please log in first.' };
    if (req.method === 'GET') req.session.returnTo = req.originalUrl;
    return req.session.save(() => res.redirect('/login'));
  }
  next();
};
exports.requireAdmin = (req, res, next) => {
  if (!req.session.user || req.session.user.role !== 'admin')
    return res.status(403).render('error', { code: 403, message: 'Admin access only.' });
  next();
};
