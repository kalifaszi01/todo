import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';
 
const app = express();
app.use(cors());
app.use(express.json());
 
const dbConfig = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'todo',
    port: 3307
});
 
//FELHASZNALOK
app.get('/users', async (req, res) => {
    try {
        const connection = await dbConfig;
        const [rows] = await connection.execute('SELECT * FROM users');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Database query failed' });
    }
});
 
app.get('/users/:id', async (req, res) => {
    const userId = req.params.id;
    try {
        const connection = await dbConfig;
        const [rows] = await connection.execute('SELECT * FROM users WHERE id = ?', [userId]);
        if (rows.length > 0) {
            res.json(rows[0]);
        } else {
            res.status(404).json({ error: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Database query failed' });
    }
});
 
app.post('/users', async (req, res) => {
    const { name, email } = req.body;
    try {
        const connection = await dbConfig;
        const [result] = await connection.execute('INSERT INTO users (name, email) VALUES (?, ?)', [name, email]);
        res.json({ id: result.insertId, name, email });
    } catch (error) {
        res.status(500).json({ error: 'Database query failed' });
    }
});
 
app.put('/users/:id', async (req, res) => {
    const userId = req.params.id;
    const { name, email } = req.body;
    try {
        const connection = await dbConfig;
        await connection.execute('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, userId]);
        res.json({ id: userId, name, email });
    } catch (error) {
        res.status(500).json({ error: 'Database query failed' });
    }
});
 
app.delete('/users/:id', async (req, res) => {
    const userId = req.params.id;
    try {
        const connection = await dbConfig;
        await connection.execute('DELETE FROM users WHERE id = ?', [userId]);
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Database query failed' });
    }
});
 
//ESEMENYEK
app.get('/events', async (req, res) => {
    try {
        const connection = await dbConfig;
        const [rows] = await connection.execute('SELECT * FROM events');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Database query failed' });
    }
});
 
app.get('/events/:id', async (req, res) => {
    const eventId = req.params.id;
    try {
        const connection = await dbConfig;
        const [rows] = await connection.execute('SELECT * FROM events WHERE id = ?', [eventId]);
        if (rows.length > 0) {
            res.json(rows[0]);
        } else {
            res.status(404).json({ error: 'Event not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Database query failed' });
    }
});
 
app.post('/events', async (req, res) => {
    const { title, description, date } = req.body;
    try {
        const connection = await dbConfig;
        const [result] = await connection.execute('INSERT INTO events (title, description, date) VALUES (?, ?, ?)', [title, description, date]);
        res.json({ id: result.insertId, title, description, date });
    } catch (error) {
        res.status(500).json({ error: 'Database query failed' });
    }
});
 
app.put('/events/:id', async (req, res) => {
    const eventId = req.params.id;
    const { title, description, date } = req.body;
    try {
        const connection = await dbConfig;
        await connection.execute('UPDATE events SET title = ?, description = ?, date = ? WHERE id = ?', [title, description, date, eventId]);
        res.json({ id: eventId, title, description, date });
    } catch (error) {
        res.status(500).json({ error: 'Database query failed' });
    }
});
 
app.delete('/events/:id', async (req, res) => {
    const eventId = req.params.id;
    try {
        const connection = await dbConfig;
        await connection.execute('DELETE FROM events WHERE id = ?', [eventId]);
        res.json({ message: 'Event deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Database query failed' });
    }
});
 
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});