
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send("Hello! Express Frontend is Running on EC2!");
});

app.get('/api', (req, res) => {
    res.json({
        message: "Express application is working",
        status: "success"
    });
});

app.listen(3000, '0.0.0.0', () => {
    console.log("Express running on port 3000");
});
