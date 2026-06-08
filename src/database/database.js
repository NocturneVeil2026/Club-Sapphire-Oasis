const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../../data/bot.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeTables();
  }
});

// Initialize database tables
function initializeTables() {
  // Tickets table
  db.run(`
    CREATE TABLE IF NOT EXISTS tickets (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      guildId TEXT NOT NULL,
      status TEXT DEFAULT 'open',
      reason TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      closedAt DATETIME
    )
  `);

  // Applications table
  db.run(`
    CREATE TABLE IF NOT EXISTS applications (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      guildId TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      answers TEXT,
      submittedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      reviewedAt DATETIME,
      reviewedBy TEXT
    )
  `);

  // Events table
  db.run(`
    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY,
      guildId TEXT NOT NULL,
      name TEXT NOT NULL,
      description TEXT,
      date DATETIME NOT NULL,
      location TEXT,
      maxAttendees INTEGER,
      createdBy TEXT NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // User Sapphires table
  db.run(`
    CREATE TABLE IF NOT EXISTS user_sapphires (
      userId TEXT PRIMARY KEY,
      guildId TEXT NOT NULL,
      sapphires INTEGER DEFAULT 0,
      lastUpdated DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // VIP Members table
  db.run(`
    CREATE TABLE IF NOT EXISTS vip_members (
      userId TEXT PRIMARY KEY,
      guildId TEXT NOT NULL,
      tier TEXT DEFAULT 'bronze',
      expiresAt DATETIME,
      addedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

// Helper functions
const dbHelper = {
  run: (sql, params = []) => {
    return new Promise((resolve, reject) => {
      db.run(sql, params, function(err) {
        if (err) reject(err);
        else resolve(this);
      });
    });
  },

  get: (sql, params = []) => {
    return new Promise((resolve, reject) => {
      db.get(sql, params, (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  },

  all: (sql, params = []) => {
    return new Promise((resolve, reject) => {
      db.all(sql, params, (err, rows) => {
        if (err) reject(err);
        else resolve(rows || []);
      });
    });
  }
};

module.exports = { db, dbHelper };
