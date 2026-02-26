const express = require('express');
const {AuthorController, BookController, getBookswithAuthor} = require('../controllers/Book-controller')

const router = express.Router()



router.post('/authors', AuthorController)
router.post('/books', BookController)
router.get('/books/:id', getBookswithAuthor)








module.exports = router