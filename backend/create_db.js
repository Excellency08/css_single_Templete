require('dotenv').config();
const fs = require('fs').promises;
const mysql = require('mysql2/promise');

async function main() {
  try {
    const sql = await fs.readFile('create_tables.sql', 'utf8');

    const host = process.env.DB_HOST || '127.0.0.1';
    const port = Number(process.env.DB_PORT || 3306);
    const user = process.env.DB_USER || 'root';
    const password = process.env.DB_PASS || '';

    const conn = await mysql.createConnection({
      host,
      port,
      user,
      password,
      multipleStatements: true,
    });

    console.log('Connected to MySQL, executing create_tables.sql...');
    await conn.query(sql);
    console.log('Database and tables created (or already exist).');
    await conn.end();
    process.exit(0);
  } catch (err) {
    console.error('Failed to create database/tables:', err && err.message ? err.message : err);
    process.exit(1);
  }
}

main();
