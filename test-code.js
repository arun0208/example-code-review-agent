// test-code.js - Sample code with intentional issues for PR review testing

const express = require('express');
const mysql = require('mysql');
const app = express();

// Hardcoded credentials (Security issue)
const DB_PASSWORD = "admin123";
const API_KEY = "sk-secret-key-12345";

// Database connection with hardcoded values
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: DB_PASSWORD,
  database: 'users'
});

// SQL Injection vulnerability
app.get('/user', (req, res) => {
  const userId = req.query.id;
  const query = "SELECT * FROM users WHERE id = " + userId;
  connection.query(query, (err, results) => {
    res.json(results);
  });
});

// XSS vulnerability - no input sanitization
app.get('/search', (req, res) => {
  const searchTerm = req.query.q;
  res.send(`<html><body>You searched for: ${searchTerm}</body></html>`);
});

// Performance issue - N+1 query in loop
async function getAllUsersWithOrders() {
  const users = await getUsers();
  const results = [];
  for (let i = 0; i < users.length; i++) {
    const orders = await getOrdersByUserId(users[i].id); // N+1 query
    results.push({ user: users[i], orders: orders });
  }
  return results;
}

// Logic issue - no error handling
function divideNumbers(a, b) {
  return a / b;
}

// Memory leak - event listener never removed
function setupListener() {
  const element = document.getElementById('button');
  element.addEventListener('click', function() {
    console.log('clicked');
  });
}

// Race condition potential
let counter = 0;
async function incrementCounter() {
  const current = counter;
  await someAsyncOperation();
  counter = current + 1;
}

// Unused variable (Style issue)
function calculateTotal(items) {
  const tax = 0.08;
  const unused = "this is never used";
  let total = 0;
  for (var i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}

// Missing null check
function getUserName(user) {
  return user.profile.name.first;
}

// Inefficient array operation
function findDuplicates(arr) {
  const duplicates = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        if (duplicates.indexOf(arr[i]) === -1) {
          duplicates.push(arr[i]);
        }
      }
    }
  }
  return duplicates;
}

// Async without proper error handling
async function fetchData(url) {
  const response = await fetch(url);
  const data = await response.json();
  return data;
}

// eval usage (Security issue)
function executeCode(code) {
  return eval(code);
}

app.listen(3000, () => {
  console.log('Server running on port 3000');
});

module.exports = { divideNumbers, calculateTotal, findDuplicates };
