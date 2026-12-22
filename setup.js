// Creates the database, tables and demo data.  Run:  npm run setup
require('dotenv').config();
const fs = require('fs');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

(async () => {
  const dbName = process.env.DB_NAME || 'learnhub';
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    allowPublicKeyRetrieval: true,
    multipleStatements: true
  });
  const sql = fs.readFileSync(__dirname + '/schema.sql', 'utf8').replace(/learnhub/g, dbName);
  await conn.query(sql);
  console.log('Tables ready in database:', dbName);

  const [[{ c }]] = await conn.query('SELECT COUNT(*) c FROM users');
  if (c === 0) {
    const admin = await bcrypt.hash('Admin@123', 10);
    const stu = await bcrypt.hash('Student@123', 10);
    await conn.query('INSERT INTO users(name,email,password,role) VALUES (?,?,?,?),(?,?,?,?)',
      ['Administrator', 'admin@learnhub.com', admin, 'admin', 'Demo Student', 'student@learnhub.com', stu, 'student']);
    const d = n => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
    const rows = [
      ['Full-Stack Web Development', 'Build complete web apps with HTML, CSS, JavaScript, Node.js, Express and MySQL. Includes 3 real projects and deployment.', 'Programming', 'Prof. Anita Rao', 'Intermediate', 'Online', 12, 4999, 60, d(10)],
      ['Python for Beginners', 'Start programming from zero. Variables, loops, functions, files and small automation projects.', 'Programming', 'Dr. Suresh Kumar', 'Beginner', 'Online', 6, 999, 100, d(5)],
      ['Machine Learning Foundations', 'Supervised and unsupervised learning with scikit-learn, model evaluation and a final capstone project.', 'Data Science', 'Dr. Meera Nair', 'Advanced', 'Hybrid', 10, 6499, 40, d(18)],
      ['Data Analysis with Excel & SQL', 'Clean, analyse and visualise data using Excel, pivot tables and SQL queries on real business datasets.', 'Data Science', 'Mr. Rohan Shetty', 'Beginner', 'Online', 5, 0, 150, d(7)],
      ['UI/UX Design Essentials', 'Design thinking, wireframing, prototyping in Figma and usability testing.', 'Design', 'Ms. Kavya Bhat', 'Beginner', 'Online', 8, 2999, 50, d(14)],
      ['Digital Marketing Masterclass', 'SEO, social media, email campaigns and Google Ads with live campaign practice.', 'Marketing', 'Mr. Arjun Pai', 'Intermediate', 'Hybrid', 6, 3499, 70, d(21)],
      ['Business Communication', 'Presentation skills, professional writing and interview preparation.', 'Business', 'Ms. Divya Hegde', 'Beginner', 'Offline', 4, 1499, 35, d(9)],
      ['Spoken English & Kannada', 'Practical conversation practice for work and daily life with weekly speaking clubs.', 'Languages', 'Mrs. Lakshmi Shenoy', 'Beginner', 'Offline', 8, 1999, 45, d(12)]
    ];
    await conn.query('USE `' + dbName + '`');
    await conn.query('INSERT INTO courses(title,description,category,instructor,level,mode,duration_weeks,fee,seats,start_date) VALUES ?', [rows]);
    console.log('Demo data added.');
    console.log('Admin   -> admin@learnhub.com   / Admin@123');
    console.log('Student -> student@learnhub.com / Student@123');
  } else console.log('Users already exist - demo data skipped.');
  await conn.end();
  console.log('Setup complete. Now run: npm start');
})().catch(e => { console.error('Setup failed:', e.message); process.exit(1); });
