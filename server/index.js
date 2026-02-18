import Fastify from 'fastify';
import cors from '@fastify/cors';
import db from './db.js';

const fastify = Fastify({ logger: true });

// Register CORS
await fastify.register(cors, {
    origin: true // Allow all origins for local dev
});

// --- HELPER: Scoring Logic ---
function calculateScore(lead) {
    let score = 20; // Base

    // Interest
    if (lead.interest === 'High') score += 40;
    else if (lead.interest === 'Medium') score += 20;
    else score += 5;

    // Status
    const statusMap = { 'New': 0, 'Contacted': 10, 'Qualified': 20, 'Proposal': 30, 'Won': 50, 'Lost': 0 };
    score += statusMap[lead.status] || 0;

    return Math.min(100, score);
}

// --- ROUTES ---

// GET All Leads
fastify.get('/api/leads', async (request, reply) => {
    const { search, status } = request.query;

    let query = `SELECT * FROM leads WHERE 1=1`;
    const params = [];

    if (search) {
        query += ` AND (companyName LIKE ? OR emails LIKE ? OR designation LIKE ?)`;
        params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    if (status) {
        query += ` AND status = ?`;
        params.push(status);
    }

    query += ` ORDER BY updatedAt DESC`;

    const stmt = db.prepare(query);
    const leads = stmt.all(...params);
    return leads;
});

// GET Single Lead
fastify.get('/api/leads/:id', async (request, reply) => {
    const stmt = db.prepare('SELECT * FROM leads WHERE id = ?');
    const lead = stmt.get(request.params.id);
    if (!lead) return reply.code(404).send({ error: 'Lead not found' });
    return lead;
});

// POST Create Lead
fastify.post('/api/leads', async (request, reply) => {
    const data = request.body;

    // Auto-calculate score
    const score = calculateScore(data);

    const stmt = db.prepare(`
        INSERT INTO leads (
            companyName, dateOfMine, typeOfCompany, noOfEmployees,
            designation, emails, phoneNo, dateOfContact, address,
            status, interest, score,
            followUp1, response1, followUp2, response2, followUp3, response3,
            note, remark
        ) VALUES (
            @companyName, @dateOfMine, @typeOfCompany, @noOfEmployees,
            @designation, @emails, @phoneNo, @dateOfContact, @address,
            @status, @interest, @score,
            @followUp1, @response1, @followUp2, @response2, @followUp3, @response3,
            @note, @remark
        )
    `);

    const result = stmt.run({ ...data, score });
    return { id: result.lastInsertRowid, ...data, score };
});

// PUT Update Lead
fastify.put('/api/leads/:id', async (request, reply) => {
    const id = request.params.id;
    const data = request.body;
    const score = calculateScore(data);

    const check = db.prepare('SELECT id FROM leads WHERE id = ?').get(id);
    if (!check) return reply.code(404).send({ error: 'Lead not found' });

    const setClause = Object.keys(data).map(k => `${k} = @${k}`).join(', ');

    const stmt = db.prepare(`
        UPDATE leads 
        SET ${setClause}, score = @score, updatedAt = CURRENT_TIMESTAMP
        WHERE id = @id
    `);

    stmt.run({ ...data, score, id });
    return { id, ...data, score };
});

// DELETE Lead
fastify.delete('/api/leads/:id', async (request, reply) => {
    const stmt = db.prepare('DELETE FROM leads WHERE id = ?');
    const result = stmt.run(request.params.id);
    if (result.changes === 0) return reply.code(404).send({ error: 'Lead not found' });
    return { success: true };
});

// IMPORT Bulk
fastify.post('/api/leads/import', async (request, reply) => {
    const leads = request.body; // Expecting array
    if (!Array.isArray(leads)) return reply.code(400).send({ error: 'Expected array of leads' });

    const insert = db.prepare(`
        INSERT INTO leads (
            companyName, dateOfMine, emails, status, interest, score
        ) VALUES (
            @companyName, @dateOfMine, @emails, 'New', @interest, @score
        )
    `);

    const transaction = db.transaction((items) => {
        for (const item of items) {
            item.score = calculateScore({ ...item, status: 'New' });
            insert.run(item);
        }
    });

    transaction(leads);
    return { count: leads.length, message: 'Import successful' };
});

// START
const start = async () => {
    try {
        await fastify.listen({ port: 3001 });
        console.log('Server running at http://localhost:3001');
    } catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};
start();
