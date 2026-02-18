import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, 'leads.db');

const db = new Database(dbPath, { verbose: console.log });

// Initialize Database
const initDb = () => {
    db.exec(`
        CREATE TABLE IF NOT EXISTS leads (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            
            -- Basic Info
            companyName TEXT NOT NULL,
            dateOfMine TEXT,
            typeOfCompany TEXT,
            noOfEmployees TEXT,
            
            -- Contact
            designation TEXT,
            emails TEXT,
            phoneNo TEXT,
            dateOfContact TEXT,
            address TEXT,
            
            -- Status & Scoring
            status TEXT DEFAULT 'New',
            interest TEXT,
            score INTEGER DEFAULT 0,
            
            -- Follow Ups
            followUp1 TEXT,
            response1 TEXT,
            followUp2 TEXT,
            response2 TEXT,
            followUp3 TEXT,
            response3 TEXT,
            
            -- Notes
            note TEXT,
            remark TEXT,
            
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
    console.log('Database initialized successfully.');
};

initDb();

export default db;
