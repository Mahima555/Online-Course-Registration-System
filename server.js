require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: process.env.SESSION_SECRET || 'dev-secret',
  resave: false, saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 8 }
}));

app.locals.CATS = ['Programming', 'Data Science', 'Design', 'Business', 'Marketing', 'Languages'];
app.locals.LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
app.locals.MODES = ['Online', 'Offline', 'Hybrid'];
const EMOJI = { 'Programming': '💻', 'Data Science': '📊', 'Design': '🎨', 'Business': '💼', 'Marketing': '📣', 'Languages': '🗣️' };
app.locals.emoji = c => EMOJI[c] || '📚';
app.locals.slug = s => s.toLowerCase().replace(/\s+/g, '-');
app.locals.fmtDate = d => new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
app.locals.inr = n => '₹' + Number(n).toLocaleString('en-IN');

app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  res.locals.flash = req.session.flash || null;
  delete req.session.flash;
  res.locals.path = req.path;
  next();
});

app.use('/', require('./routes/public'));
app.use('/', require('./routes/auth'));
app.use('/', require('./routes/student'));
app.use('/admin', require('./routes/admin'));

app.use((req, res) => res.status(404).render('error', { code: 404, message: 'Page not found.' }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', { code: 500, message: 'Something went wrong on the server.' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('LearnHub running on http://localhost:' + PORT));
