const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());

app.get('/', (req, res) => {
    res.send('FSD Notes Portal Backend is Running');
});

app.get('/files/:filename', (req, res) => {
    const filename = path.basename(req.params.filename);

    const filePath = path.join(__dirname, 'files', filename);

    res.download(filePath, (error) => {
        if (error && !res.headersSent) {
            res.status(404).send('File not found');
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});