// server.js
// Main server file for your REST API
// 
// ⚠️ IMPORTANT: This uses ES Modules (ESM)
// - Use import/export (not require/module.exports)
// - File extensions (.js) are REQUIRED in imports
// - Must have "type": "module" in package.json

// TODO: Import required packages
// Note: File extension .js is REQUIRED for local imports in ESM!
import express from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';
import db from './database.js';  // ⚠️ Don't forget the .js!

// TODO: Create Express app
const app = express();

// TODO: Set port number
const PORT = 3000;

// Middleware to parse JSON request bodies
// ✅ This is built into Express 4.16+ (no need for body-parser package!)
app.use(express.json());

// CORS - allow frontend dev server to access this API
app.use(cors());

// ============================================
// ROUTES
// ============================================


// ============================================
// YEARS & TRANSACTIONS API
// ============================================

/**
 * GET /api/years - Return all years
 */
app.get('/api/years', async (req, res) => {
  try {
    await db.read();
    const years = db.data.years || [];
    res.status(200).json({ success: true, count: years.length, data: years });
  } catch (error) {
    console.error('Error in GET /api/years:', error);
    res.status(500).json({ success: false, message: 'Error retrieving years', error: error.message });
  }
});

/**
 * GET /api/years/:year - Get a single year object
 */
app.get('/api/years/:year', async (req, res) => {
  try {
    const yearParam = parseInt(req.params.year);
    if (isNaN(yearParam)) return res.status(400).json({ success: false, message: 'Invalid year' });
    await db.read();
    const yearObj = (db.data.years || []).find(y => y.year === yearParam);
    if (!yearObj) return res.status(404).json({ success: false, message: 'Year not found' });
    res.status(200).json({ success: true, data: yearObj });
  } catch (error) {
    console.error('Error in GET /api/years/:year:', error);
    res.status(500).json({ success: false, message: 'Error retrieving year', error: error.message });
  }
});

/**
 * POST /api/years - Create a new year
 * Body: { year: 2026 }
 */
app.post('/api/years', async (req, res) => {
  try {
    const { year } = req.body;
    const newYear = parseInt(year);
    if (isNaN(newYear)) return res.status(400).json({ success: false, message: 'Invalid year' });
    await db.read();
    const existing = (db.data.years || []).find(y => y.year === newYear);
    if (existing) return res.status(400).json({ success: false, message: 'Year already exists' });

    // create months structure
    const months = db.data.years && db.data.years[0] && db.data.years[0].months
      ? db.data.years[0].months.map(m => ({ name: m.name, transactions: [] }))
      : [
        { name: 'January', transactions: [] }, { name: 'February', transactions: [] }, { name: 'March', transactions: [] },
        { name: 'April', transactions: [] }, { name: 'May', transactions: [] }, { name: 'June', transactions: [] },
        { name: 'July', transactions: [] }, { name: 'August', transactions: [] }, { name: 'September', transactions: [] },
        { name: 'October', transactions: [] }, { name: 'November', transactions: [] }, { name: 'December', transactions: [] }
      ];

    const newYearObj = { year: newYear, months };
    await db.update(({ years }) => years.push(newYearObj));
    // ensure sort desc
    await db.read();
    db.data.years.sort((a, b) => b.year - a.year);
    await db.write();
    res.status(201).json({ success: true, data: newYearObj });
  } catch (error) {
    console.error('Error in POST /api/years:', error);
    res.status(500).json({ success: false, message: 'Error creating year', error: error.message });
  }
});

/**
 * DELETE /api/years/:year - Remove a year
 */
app.delete('/api/years/:year', async (req, res) => {
  try {
    const yearParam = parseInt(req.params.year);
    if (isNaN(yearParam)) return res.status(400).json({ success: false, message: 'Invalid year' });
    await db.read();
    const index = (db.data.years || []).findIndex(y => y.year === yearParam);
    if (index === -1) return res.status(404).json({ success: false, message: 'Year not found' });
    let deleted;
    await db.update(({ years }) => { deleted = years.splice(index, 1); });
    res.status(200).json({ success: true, data: deleted[0] });
  } catch (error) {
    console.error('Error in DELETE /api/years/:year:', error);
    res.status(500).json({ success: false, message: 'Error deleting year', error: error.message });
  }
});

/**
 * POST /api/years/:year/months/:month/transactions - Add a transaction to a month
 * Body: { date: 'YYYY-MM-DD', item: '...', price: 12.34 }
 */
app.post('/api/years/:year/months/:month/transactions', async (req, res) => {
  try {
    const yearParam = parseInt(req.params.year);
    const monthParam = req.params.month; // month name expected
    const { date, item, price } = req.body;
    if (isNaN(yearParam) || !monthParam) return res.status(400).json({ success: false, message: 'Invalid params' });
    if (!date || !item || price === undefined) return res.status(400).json({ success: false, message: 'Missing fields' });

    await db.read();
    const yearObj = (db.data.years || []).find(y => y.year === yearParam);
    if (!yearObj) return res.status(404).json({ success: false, message: 'Year not found' });
    const monthObj = yearObj.months.find(m => m.name.toLowerCase() === monthParam.toLowerCase());
    if (!monthObj) return res.status(404).json({ success: false, message: 'Month not found' });

    // validate date falls into the year/month
    const d = new Date(date);
    if (isNaN(d)) return res.status(400).json({ success: false, message: 'Invalid date format' });
    if (d.getFullYear() !== yearParam || d.toLocaleString('en-US', { month: 'long' }).toLowerCase() !== monthObj.name.toLowerCase()) {
      return res.status(400).json({ success: false, message: `Date must fall within ${monthObj.name} ${yearParam}` });
    }

    const txn = { id: uuidv4(), date, item, price: Number(price), createdAt: new Date().toISOString() };
    await db.update(({ years }) => {
      const y = years.find(y => y.year === yearParam);
      const m = y.months.find(m => m.name.toLowerCase() === monthParam.toLowerCase());
      m.transactions.push(txn);
      // sort by date ascending
      m.transactions.sort((a, b) => new Date(a.date) - new Date(b.date));
    });
    res.status(201).json({ success: true, data: txn });
  } catch (error) {
    console.error('Error in POST /api/years/:year/months/:month/transactions:', error);
    res.status(500).json({ success: false, message: 'Error adding transaction', error: error.message });
  }
});

/**
 * DELETE /api/years/:year/months/:month/transactions/:id - Delete a transaction
 */
app.delete('/api/years/:year/months/:month/transactions/:id', async (req, res) => {
  try {
    const yearParam = parseInt(req.params.year);
    const monthParam = req.params.month;
    const { id } = req.params;
    if (isNaN(yearParam) || !monthParam) return res.status(400).json({ success: false, message: 'Invalid params' });
    await db.read();
    const yearObj = (db.data.years || []).find(y => y.year === yearParam);
    if (!yearObj) return res.status(404).json({ success: false, message: 'Year not found' });
    const monthObj = yearObj.months.find(m => m.name.toLowerCase() === monthParam.toLowerCase());
    if (!monthObj) return res.status(404).json({ success: false, message: 'Month not found' });
    const idx = monthObj.transactions.findIndex(t => t.id === id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Transaction not found' });
    let deleted;
    await db.update(({ years }) => {
      const y = years.find(y => y.year === yearParam);
      const m = y.months.find(m => m.name.toLowerCase() === monthParam.toLowerCase());
      deleted = m.transactions.splice(idx, 1);
    });
    res.status(200).json({ success: true, data: deleted[0] });
  } catch (error) {
    console.error('Error in DELETE /api/years/:year/months/:month/transactions/:id:', error);
    res.status(500).json({ success: false, message: 'Error deleting transaction', error: error.message });
  }
});

// Use an un-anchored handler so path-to-regexp doesn't try to parse '*'
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    requestedUrl: req.originalUrl
  });
});

// ============================================
// START SERVER
// ============================================
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 Test your API with Postman!`);
  console.log(`📊 Database file: db.json (created after first write)`);
});

/*
 * ====================================
 * ESM QUICK REFERENCE
 * ====================================
 * 
 * ❌ CommonJS (OLD - don't use):
 *   const express = require('express');
 *   module.exports = router;
 * 
 * ✅ ESM (CURRENT - use this):
 *   import express from 'express';
 *   export default router;
 * 
 * ⚠️ LOCAL IMPORTS NEED .js EXTENSION:
 *   import db from './database.js';  // ✅ Correct
 *   import db from './database';     // ❌ Will fail!
 * 
 * ====================================
 * EXPRESS QUICK REFERENCE
 * ====================================
 * 
 * req.params  → URL parameters (/api/games/:id → req.params.id)
 * req.body    → POST/PUT request body (parsed by express.json())
 * req.query   → Query string (/api/games?genre=rpg → req.query.genre)
 * 
 * res.status(200).json({}) → Send JSON response with status
 * res.json({})             → Send JSON (default 200)
 * 
 * Status codes:
 *   200 - OK (GET, PUT, DELETE success)
 *   201 - Created (POST success)
 *   400 - Bad Request (validation error)
 *   404 - Not Found (resource doesn't exist)
 *   500 - Server Error (something broke)
 */
