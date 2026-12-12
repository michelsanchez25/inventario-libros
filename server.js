const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
app.use(cors({ origin: '[http://127.0.0.1:5500](http://127.0.0.1:5500)' }));
app.use(express.json());

app.get('/libros', async (req, res) => {
    const { rows } = await pool.query('SELECT * FROM libros ORDER BY id DESC');
    res.json(rows);
});

app.post('/libros', async (req, res) => {
    const { titulo, autor } = req.body;
    const { rows } = await pool.query(
        'INSERT INTO libros (titulo, autor) VALUES ($1, $2) RETURNING *',
        [titulo, autor]
    );
    res.status(201).json(rows[0]);
});

app.listen(3000, () => console.log('API activa en http://localhost:3000'));