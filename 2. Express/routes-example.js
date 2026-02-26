const express = require('express');
const app = express();

// root route

app.get('/', (req, res)=> {
    res.send('Welcome to our home page')
});
app.get('/product', (req, res) => {
    const products = [
        {
        id : 1,
        label : 'product 1',
    },
      {
        id : 2,
        label : 'product 2',
    },
      {
        id : 3,
        label : 'product 3',
    },
]
res.json(products)
})
app.get('/product/:id', (req, res) => {
    const productId = parseInt(req.params.id)
     const products = [
        {
        id : 1,
        label : 'product 1',
    },
      {
        id : 2,
        label : 'product 2',
    },
      {
        id : 3,
        label : 'product 3',
    },
]

const getSingleProduct = products.find((product) => product.id === productId)
  if(getSingleProduct) {
    res.json(getSingleProduct)
  } else{
    res.status(404).send('Product not found')
  }
})

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`server is runnig at port ${PORT}`);
    
})