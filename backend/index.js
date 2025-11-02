// index.js

const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = 3000;

// Middleware to parse JSON bodies from incoming requests
app.use(express.json()); 

// --- PostgreSQL Setup ---
const pool = new Pool({
  user: 'postgres',        // e.g., 'postgres'
  host: 'localhost',
  database: 'postgres',    // e.g., 'my_api_db'
  password: 'Hansitha',// !! CHANGE THIS !!
  port: 5432, 
});

// Test Database Connection
pool.connect((err, client, release) => {
  if (err) {
    return console.error('Error acquiring client', err.stack);
  }
  console.log('Successfully connected to PostgreSQL!');
  release();
});
// -----------------------

// Basic Test Route
app.get('/', (req, res) => {
  res.send('Node/Express/Postgres Backend is running!');
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});