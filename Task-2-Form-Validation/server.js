const express = require('express');
const app = express();
const PORT = 3002;

// Temporary server-side storage
const tempStorage = [];

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/', (req, res) => {
    res.render('index', { errors: [], success: false, data: tempStorage });
});

app.post('/register', (req, res) => {
    const { fullname, email, password } = req.body;
    let errors = [];

    // Server-Side Validation
    if (!fullname || fullname.trim().length < 3) {
        errors.push("Full name must be at least 3 characters long.");
    }
    if (!email || !email.includes('@')) {
        errors.push("Please provide a valid email address.");
    }
    if (!password || password.length < 6) {
        errors.push("Password must be at least 6 characters long.");
    }

    if (errors.length > 0) {
        res.render('index', { errors, success: false, data: tempStorage });
    } else {
        // Store validated data in temporary storage
        const newUser = { id: Date.now(), fullname, email };
        tempStorage.push(newUser);
        res.render('index', { errors: [], success: true, data: tempStorage });
    }
});

app.listen(PORT, () => {
    console.log(`Task 2 Server is running on http://localhost:${PORT}`);
});
