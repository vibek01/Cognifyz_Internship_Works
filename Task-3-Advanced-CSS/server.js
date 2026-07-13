const express = require('express');
const path = require('path');
const app = express();
const PORT = 3003;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
    console.log(`Task 3 Server (Static) is running on http://localhost:${PORT}`);
});
