const express = require('express');
const path = require('path');
const app = express();
const PORT = 3004;

// Serve static files from 'public'
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
    console.log(`Task 4 Server is running on http://localhost:${PORT}`);
});
