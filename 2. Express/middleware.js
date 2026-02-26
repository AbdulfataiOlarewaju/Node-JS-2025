// middleware functions are functions that have access to req and res object

// the only thing middleware has is next middleware function which will call next middleware function in the stack

const express = require('express')

const app = express()

// define middleware function

const myFirstMiddleware = (req, res, next) => {
    console.log('this is my first middleware and it will run on every request');
    next()
}



app.use(myFirstMiddleware);

app.get('/', (req, res) => {
    res.send('Home Page')
})

app.get('/about', (req, res) => {
    res.send('About Page')
})

const PORT = 3000;

app.listen(PORT, () => {
    console.log('server is running on port ' + PORT);
    
})