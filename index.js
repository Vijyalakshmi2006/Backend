require('dotenv').config()
const express = require('express');

const app = express();

console.log("chai aur code");

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/twitter', (req, res) => {
    res.send('vijya dotcom');
})
app.get('/login', (req, res) => {
    res.send('<h1>Please login at chai aur code</h1>');
});

app.listen(process.env.PORT || 3000, () => {
    console.log(`Server started at port ${process.env.PORT || 3000}`);
});