const express = require('express');
const moongoose = require('mongoose');

const app = express();

app.get('/', (req, res) => {
    res.send('Hello World notebook');
});

const port = process.env.PORT;

moongoose
    .connect(process.env.DB_URL)
    .then(() => {
        console.log('Connected to mongoDB! Starting server');

        app.listen(port, () => {
            console.log(`Example app listening on port ${port}`);
        });
    })
    .catch((err) => {
        console.log('Something went wrong');
        console.log(err);
    });
