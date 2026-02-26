require('dotenv').config()
const express = require('express');
const connectToDb = require('./database/db')
const authRoute = require('./routes/auth-route')
const homeRoute = require('./routes/home-route')
const adminRoute = require('./routes/admin-route')
const uplaodImageRoute = require('./routes/image-route')
const getAllImageRoute = require('./routes/image-route')

const app = express();
// connect to db
connectToDb() 

// middleware 
app.use(express.json())

app.use('/api/user', authRoute)
app.use('/api/home', homeRoute)
app.use('/api/admin', adminRoute)
app.use('/api/image', uplaodImageRoute)
app.use('/api/image', getAllImageRoute)    
 

const PORT = process.env.PORT || 3000; 

app.listen(PORT, ()=> {
    console.log(`server is now listening to port ${PORT}`); 
    
})