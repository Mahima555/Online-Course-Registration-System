# LearnHub - Online Course Registration System

Stack: Node.js + Express + EJS + MySQL (mysql2) + bcryptjs + express-session.

## Run (5 steps)
1. Install Node.js 18+ and MySQL 8 (or XAMPP/MariaDB) and start the MySQL server.
2. Open a terminal in this folder and run:  npm install
3. Copy .env.example to .env and set DB_PASSWORD (your MySQL root password).
4. Create DB + tables + demo data:  npm run setup
5. Start the site:  npm start   -> open http://localhost:3000

## Demo logins
- Admin: admin@learnhub.com / Admin@123
- Student: student@learnhub.com / Student@123

schema.sql is also provided if you prefer to import the tables manually in MySQL Workbench / phpMyAdmin.
