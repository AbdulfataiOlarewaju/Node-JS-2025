require('dotenv').config()
// const express = require('express')
const express = require('express')
const mongoose = require('mongoose')
const ProductRoute = require('./Route/Product-route')
const BookRoute = require('./Route/Book-route')


const app = express()

// connect to db
mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log('Connected to MongoDB database');
}).catch((Error) => {console.log(Error);
})

app.use(express.json())

app.use('/products', ProductRoute)
app.use('/reference', BookRoute)

const PORT = process.env.PORT || 3000 

app.listen(PORT, ()=>{
    console.log(`server is now running on port ${PORT}`);           
       
})




