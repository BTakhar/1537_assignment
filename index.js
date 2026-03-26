const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 8000;

// Serves frontend files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Path for HTML snippet callback - Requirements met: function callback & fs.readFile
app.get('/ajax-html', (req, res) => {
    // Points to the 'data' folder in your root
    fs.readFile(path.join(__dirname, 'data', 'table.html'), 'utf8', (err, data) => {
        if (err) return res.status(500).send('Error');
        res.send(data);
    });
});

// Path for JSON snippet callback - Requirements met: function callback & fs.readFile
app.get('/ajax-json', (req, res) => {
    // Points to the 'data' folder in your root
    fs.readFile(path.join(__dirname, 'data', 'data.json'), 'utf8', (err, data) => {
        if (err) return res.status(500).send('Error');
        res.json(JSON.parse(data));
    });
});

app.listen(PORT);