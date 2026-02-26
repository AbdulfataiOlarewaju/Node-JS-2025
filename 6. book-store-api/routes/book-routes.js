

const express = require('express')

const router = express.Router()
const { getAllBooks, getSingleBooks, AddNewBook, updateBook, deleteBook } = require('../controllers/book-controllers')


// home routes
router.get('/', (req, res)=> {
    res.json('Welcome to book store api')
})

// get all books
router.get('/get', getAllBooks)


// get single book
router.get('/get/:id', getSingleBooks)


// add new book
router.post('/add', AddNewBook)


// update a book
router.put('/update/:id', updateBook) 


// delete a book
router.delete('/delete/:id', deleteBook)


module.exports = router; 