const express = require('express');

const app = express();

// middleware

app.use(express.json())

let books = [
    {
        id : '1',
        tittle : 'Book 1'
    },
    {
        id : '2',
        tittle : 'Book 2'
    },
    {
        id : '3',
        tittle : 'Book 3'
    },
]
app.get('/', (req, res)=> {
    res.json({
        message : 'welcom to our book store api',
    })
})
app.get('/book', (req, res) => {
    res.json(books)
})

const port = 3000;
app.listen(port, ()=> {
    console.log('server is now');
    
})