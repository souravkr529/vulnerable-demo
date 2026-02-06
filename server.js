const express = require('express');
const mysql = require('mysql');
const exec = require('child_process').exec;
const app = express();

// SECURITY ISSUE 1: Hardcoded Secrets (High/Critical)
// GitHub Secret Scanning should catch this.
const AWS_ACCESS_KEY_ID = "AKIAIOSFODNN7EXAMPLE";
const AWS_SECRET_ACCESS_KEY = "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY";

// SECURITY ISSUE 2: Database Credentials in Code
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password123', // Hardcoded password
  database: 'test_db'
});

app.get('/user', (req, res) => {
  const userId = req.query.id;
  
  // SECURITY ISSUE 3: SQL Injection (Critical)
  // CodeQL should catch this.
  const query = "SELECT * FROM users WHERE id = " + userId; 
  
  connection.query(query, (error, results) => {
    if (error) throw error;
    res.json(results);
  });
});

app.get('/ping', (req, res) => {
  const ip = req.query.ip;
  
  // SECURITY ISSUE 4: Remote Code Execution / Command Injection (Critical)
  // CodeQL should catch this.
  exec("ping -c 4 " + ip, function (error, stdout, stderr) {
    res.send(stdout);
  });
});

app.listen(3000, () => {
  console.log('Vulnerable server running on port 3000');
});
