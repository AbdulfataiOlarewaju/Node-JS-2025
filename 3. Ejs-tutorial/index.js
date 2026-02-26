const { name } = require('ejs');
const express = require('express')

const path = require('path')



//set the view engine to ejs
const app = express();
app.set('view engine', 'ejs');
// set the directory for the views
app.set('views', path.join(__dirname, 'views'));



const products = [
    {
        id: 1,
        name: 'Product 1',
    },
    {
        id: 2,
        name: 'Product 2',  
    },
    {
        id: 3,
        name: 'Product 3',
    }
]

app.get('/', (req, res)=> {
    res.render('home', {tittle: 'Home', products: products})
})
app.get('/about', (req, res)=> {
    res.render('about', {tittle: 'About'})
})


const port = 3000;

app.listen(port, ()=> {
    console.log(`Server is running on port ${port}`);
    
})