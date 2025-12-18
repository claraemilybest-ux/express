import express from 'express';
import fs from 'fs';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get('/', (req, res) => {
    res.send('Hello, Express');

});
app.get('/{apple}pie/:count', (req, res) => {
    const count = req.params.count;
    res.send(`Pie requested: ${count}`);

});
app.get(/.*fly$/, function (req, res) {
 res.send('/.*fly$/');
});

app.get('/user', (req, res) => {
    res.send(`Hello, ${req.body.username}`);

});
app.get('/time', (req, res) => {
    const currentTime = new Date().toLocaleTimeString();
    res.send(`Current server time is: ${currentTime}`);
});

app.listen(port, () => {
    console.log(`server running on port ${port}`);
});