const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: 'password',
    database: 'url_shortener'
};

let dbConnection;
async function initDb() {
    try {
        dbConnection = await mysql.createConnection(dbConfig);
        console.log('Connected to MySQL database!');
    } catch (err) {
        console.error('Failed to connect to MySQL:', err.message);
        process.exit(1);
    }
}
initDb();

const generateShortCode = () => crypto.randomBytes(3).toString('base64').replace(/\//g, '_').replace(/\+/g, '-').substring(0, 6);

app.post('/shorten', async (req, res) => {
    const { originalUrl } = req.body;
    if (!originalUrl) {
        return res.status(400).json({ error: 'Original URL is required.' });
    }

    try {
        let shortCode = generateShortCode();
        // Basic collision check, could be more robust
        const [existing] = await dbConnection.execute('SELECT id FROM urls WHERE short_code = ?', [shortCode]);
        if (existing.length > 0) { 
            shortCode = generateShortCode(); // Try again once
        }

        await dbConnection.execute(
            'INSERT INTO urls (original_url, short_code) VALUES (?, ?)',
            [originalUrl, shortCode]
        );
        res.status(201).json({ shortUrl: `http://localhost:${port}/${shortCode}` });
    } catch (err) {
        console.error('Error shortening URL:', err);
        res.status(500).json({ error: 'Failed to shorten URL.' });
    }
});

app.get('/:shortCode', async (req, res) => {
    const { shortCode } = req.params;
    try {
        const [rows] = await dbConnection.execute('SELECT original_url FROM urls WHERE short_code = ?', [shortCode]);
        if (rows.length === 0) {
            return res.status(404).send('URL not found.');
        }
        res.redirect(301, rows[0].original_url);
    } catch (err) {
        console.error('Error retrieving original URL:', err);
        res.status(500).send('Server error.');
    }
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
