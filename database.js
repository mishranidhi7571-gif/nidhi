const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./vcentre.db", (err) => {
    if (err) {
        console.error("Database connection error:", err.message);
    } else {
        console.log("Connected to SQLite database");
    }
});

// Create tables
db.serialize(() => {

    db.run(`CREATE TABLE IF NOT EXISTS child (
        child_id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        dob TEXT,
        gender TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS vaccination_record (
        record_id INTEGER PRIMARY KEY AUTOINCREMENT,
        child_id INTEGER,
        vaccine_id INTEGER,
        date_given TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS vaccines (
    vaccine_id INTEGER PRIMARY KEY AUTOINCREMENT,
    vaccine_name TEXT,
    due_age TEXT
)`);

db.run(`INSERT OR IGNORE INTO vaccines (vaccine_name, due_age) VALUES
('BCG','Birth'),
('Hepatitis B','Birth'),
('OPV-0','Birth'),

('OPV-1','6 Weeks'),
('Pentavalent-1','6 Weeks'),
('Rotavirus-1','6 Weeks'),
('IPV-1','6 Weeks'),
('PCV-1','6 Weeks'),

('OPV-2','10 Weeks'),
('Pentavalent-2','10 Weeks'),
('Rotavirus-2','10 Weeks'),

('OPV-3','14 Weeks'),
('Pentavalent-3','14 Weeks'),
('Rotavirus-3','14 Weeks'),
('IPV-2','14 Weeks'),
('PCV-2','14 Weeks'),

('MR-1','9 Months'),
('PCV Booster','9 Months'),
('Vitamin A-1','9 Months'),
('JE-1','9 Months'),

('DPT Booster-1','16-24 Months'),
('OPV Booster','16-24 Months'),
('MR-2','16-24 Months'),
('JE-2','16-24 Months'),

('DPT Booster-2','5 Years'),
('Td','10 Years'),
('Td Booster','16 Years')
`);
});

db.run(`CREATE TABLE IF NOT EXISTS vaccine_schedule (
    schedule_id INTEGER PRIMARY KEY AUTOINCREMENT,
    child_id INTEGER,
    vaccine_name TEXT,
    due_date TEXT,
    status TEXT DEFAULT 'Pending'
)`);

module.exports = db;