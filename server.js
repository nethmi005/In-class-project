// port config
const port = 3001;

// express config
const exp = require('express');

// config the server application
const app = exp();

let name = "Guest";

app.use(exp.json());
app.use(exp.urlencoded({ extended: true }));
app.use(exp.static('public'));

// POST request
app.post('/api/name', (req, res) => {
    name = req.body.name;
    res.json({ message: "Name received successfully" });
});

// GET request
app.get('/api/hi', (req, res) => {
    res.json({ message: `Hello ${name}` });
});

// start server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log("Press CTRL + C to stop the server");
});