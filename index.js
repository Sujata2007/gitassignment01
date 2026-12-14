
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Hello! My GitHub project is running successfully!');
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
