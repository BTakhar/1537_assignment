const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 8000;

// Serve frontend files
app.use(express.static(path.join(__dirname, '../public')));

// Route: HTML snippet
app.get('/getHTML', (req, res) => {
    fs.readFile(path.join(__dirname, '../data/table.html'), 'utf8', (err, data) => {
        if (err) return res.status(500).send('Error loading HTML');
        res.send(data);
    });
});

// Route: JSON data
app.get('/getJSON', (req, res) => {
    fs.readFile(path.join(__dirname, '../data/data.json'), 'utf8', (err, data) => {
        if (err) return res.status(500).send('Error loading JSON');
        res.json(JSON.parse(data));
    });
});

app.listen(PORT);