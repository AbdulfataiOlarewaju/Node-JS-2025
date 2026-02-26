const express = require('express')

const app = express()


// application level settings

app.set('view engine', 'ejs')


// routing
app.get('/', (req, res) => {
    res.send('Home page')
})

app.post('/api/data', (req, res) => {
    res.json({
        message : 'Data recieved',
        data : res.body
    })
})

app.use((Error, req, res, next) => {
    console.log(Error);
    res.status(500).send('something went wrong')
    
})
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`server is now runni on port ${PORT}`);
    
})