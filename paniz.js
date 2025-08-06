const express = require('express');
const path = require('path');

const app = express();
const PORT = 3050;

// Serve static files (e.g., CSS, JS, images) from the current directory
app.use(express.static(path.join(__dirname)));

// Serve index.html for the root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
