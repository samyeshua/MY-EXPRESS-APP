const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('public'));

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

const items = ['Apple', 'Banana', 'Orange'];

app.get('/items', (req, res) => {
    res.json(items);
});

app.post('/items', (req, res) => {
    const newItem = req.body.item;
    items.push(newItem);
    res.json(items);
})

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.use((err, req, res, next) => {
    console.error(err.stack); 
    res.status(500).send('Something broke');
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});