const express = require('express');
const path = require('path');
const app = express();
const PORT = 3005;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory Database for Task 5
let items = [
    { id: 1, name: 'Learn Express', status: 'In Progress' },
    { id: 2, name: 'Build a REST API', status: 'Pending' }
];

// --- RESTful API Endpoints ---

// READ all items
app.get('/api/items', (req, res) => {
    res.json(items);
});

// CREATE a new item
app.post('/api/items', (req, res) => {
    const { name, status } = req.body;
    if (!name) return res.status(400).json({ error: 'Name is required' });

    const newItem = {
        id: items.length > 0 ? items[items.length - 1].id + 1 : 1,
        name,
        status: status || 'Pending'
    };
    items.push(newItem);
    res.status(201).json(newItem);
});

// DELETE an item
app.delete('/api/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = items.findIndex(item => item.id === id);
    
    if (index !== -1) {
        const deleted = items.splice(index, 1);
        res.json(deleted[0]);
    } else {
        res.status(404).json({ error: 'Item not found' });
    }
});

app.listen(PORT, () => {
    console.log(`Task 5 Server (API) is running on http://localhost:${PORT}`);
});
