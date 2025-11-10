const express = require('express');
const router = express.Router();
const db = require('../database/db');

// Get all resources
router.get('/', (req, res) => {
  const query = 'SELECT * FROM resources ORDER BY created_at DESC';
  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Get single resource
router.get('/:id', (req, res) => {
  const query = 'SELECT * FROM resources WHERE id = ?';
  db.get(query, [req.params.id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Resource not found' });
    }
    res.json(row);
  });
});

// Create new resource
router.post('/', (req, res) => {
  const { name, category, quantity, unit, status, location, description } = req.body;
  const query = `INSERT INTO resources (name, category, quantity, unit, status, location, description)
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;
  
  db.run(query, [name, category, quantity, unit, status, location, description], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ id: this.lastID, message: 'Resource created successfully' });
  });
});

// Update resource
router.put('/:id', (req, res) => {
  const { name, category, quantity, unit, status, location, description } = req.body;
  const query = `UPDATE resources 
                 SET name = ?, category = ?, quantity = ?, unit = ?, status = ?, 
                     location = ?, description = ?, updated_at = CURRENT_TIMESTAMP
                 WHERE id = ?`;
  
  db.run(query, [name, category, quantity, unit, status, location, description, req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Resource not found' });
    }
    res.json({ message: 'Resource updated successfully' });
  });
});

// Delete resource
router.delete('/:id', (req, res) => {
  const query = 'DELETE FROM resources WHERE id = ?';
  db.run(query, [req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Resource not found' });
    }
    res.json({ message: 'Resource deleted successfully' });
  });
});

// Get transactions for a resource
router.get('/:id/transactions', (req, res) => {
  const query = 'SELECT * FROM transactions WHERE resource_id = ? ORDER BY created_at DESC';
  db.all(query, [req.params.id], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Create transaction
router.post('/:id/transactions', (req, res) => {
  const { type, quantity, note } = req.body;
  const query = 'INSERT INTO transactions (resource_id, type, quantity, note) VALUES (?, ?, ?, ?)';
  
  db.run(query, [req.params.id, type, quantity, note], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    // Update resource quantity based on transaction type
    const updateQuery = type === 'in' 
      ? 'UPDATE resources SET quantity = quantity + ? WHERE id = ?'
      : 'UPDATE resources SET quantity = quantity - ? WHERE id = ?';
    
    db.run(updateQuery, [quantity, req.params.id], (err) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ id: this.lastID, message: 'Transaction created successfully' });
    });
  });
});

module.exports = router;
