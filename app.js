const express = require('express');
const app = express();

app.set("view engine", "ejs");


app.get('/', (req, res) => {
    // res.send('Hello World from Express');
    res.render("home");
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
