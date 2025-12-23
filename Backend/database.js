// database.js
// This file sets up and initializes our LowDB database
// 
// ⚠️ IMPORTANT: LowDB 7.x is ESM-only!
// - Must use import/export (not require/module.exports)
// - Must have "type": "module" in package.json

// TODO: Import JSONFilePreset from 'lowdb/node'
// Hint: import { JSONFilePreset } from 'lowdb/node';
import { JSONFilePreset } from 'lowdb/node';

// TODO: Define your default data structure
// This is what your database looks like when first created
// Replace 'yourResource' with your chosen resource name (e.g., tasks, books, movies)

import { v4 as uuidv4 } from 'uuid';

// Explicit seed data for years 2025 and 2024 (months as arrays with transactions)
const defaultData = {
  years: [
    {
      year: 2025,
      months: [
        { name: 'January', transactions: [
          { id: uuidv4(), date: '2025-01-08', item: 'noodles', price: 20 },
          { id: uuidv4(), date: '2025-01-20', item: 'candle', price: 30 }
        ] },
        { name: 'February', transactions: [] },
        { name: 'March', transactions: [] },
        { name: 'April', transactions: [] },
        { name: 'May', transactions: [] },
        { name: 'June', transactions: [] },
        { name: 'July', transactions: [] },
        { name: 'August', transactions: [] },
        { name: 'September', transactions: [] },
        { name: 'October', transactions: [] },
        { name: 'November', transactions: [] },
        { name: 'December', transactions: [] }
      ]
    },
    {
      year: 2024,
      months: [
        { name: 'January', transactions: [
          { id: uuidv4(), date: '2024-01-08', item: 'noodles', price: 20 },
          { id: uuidv4(), date: '2024-01-20', item: 'candle', price: 30 }
        ] },
        { name: 'February', transactions: [] },
        { name: 'March', transactions: [] },
        { name: 'April', transactions: [] },
        { name: 'May', transactions: [] },
        { name: 'June', transactions: [] },
        { name: 'July', transactions: [] },
        { name: 'August', transactions: [] },
        { name: 'September', transactions: [] },
        { name: 'October', transactions: [] },
        { name: 'November', transactions: [] },
        { name: 'December', transactions: [] }
      ]
    }
  ]
};

// TODO: Initialize the database with JSONFilePreset
// Hint: await JSONFilePreset('db.json', defaultData)
// Note: Top-level await works in ESM!
const db = await JSONFilePreset('db.json', defaultData);

// Export the database so other files can use it
export default db;

/*
 * ====================================
 * LowDB 7.x Quick Reference
 * ====================================
 * 
 * READING DATA:
 *   await db.read();
 *   const items = db.data.yourResource;
 * 
 * CREATING (using update - recommended):
 *   await db.update(({ yourResource }) => yourResource.push(newItem));
 * 
 * CREATING (manual approach):
 *   await db.read();
 *   db.data.yourResource.push(newItem);
 *   await db.write();
 * 
 * UPDATING:
 *   await db.read();
 *   const index = db.data.yourResource.findIndex(item => item.id === id);
 *   db.data.yourResource[index] = updatedItem;
 *   await db.write();
 * 
 * DELETING:
 *   await db.update(({ yourResource }) => {
 *     const index = yourResource.findIndex(item => item.id === id);
 *     yourResource.splice(index, 1);
 *   });
 * 
 * ⚠️ GOTCHA: The db.json file won't exist until you write data for the first time!
 * 
 * ⚠️ LIMITATIONS (for learning only, not production):
 *   - Max ~1,000 records before performance issues
 *   - ~10MB file size limit
 *   - Full file rewrite on every save
 *   - No concurrent write support
 */
