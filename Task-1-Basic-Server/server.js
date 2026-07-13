const express = require('express');
const app = express();
const PORT = 3001;

// Set EJS as templating engine
app.set('view engine', 'ejs');

// Middleware to parse URL-encoded bodies (form data)
app.use(express.urlencoded({ extended: true }));

// GET route to render the form
app.get('/', (req, res) => {
    res.render('index', { message: null });
});

// POST route to handle form submission
app.post('/submit', (req, res) => {
    const { username, email } = req.body;
    console.log(`\n---> [Task 1] Received POST request from ${username} (${email})`);
    const message = `Hello ${username}, your email (${email}) was received via POST request!`;
    res.render('index', { message });
});

app.listen(PORT, () => {
    console.log(`Task 1 Server is running on http://localhost:${PORT}`);
});
