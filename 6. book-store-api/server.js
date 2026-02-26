require('dotenv').config()
const express = require('express')
const connnectToDB = require('./database/db')
const BookRoutes = require('./routes/book-routes')

const app = express()

// connect to db

connnectToDB()

// middleware
app.use(express.json())

app.use('/api/book', BookRoutes)




const PORT = process.env.PORT || 3000

app.listen(PORT, ()=> {
    console.log(`server is now listen to port ${PORT}`);
    
})