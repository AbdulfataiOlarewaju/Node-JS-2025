const Book = require('../Model/Book')
const Author = require('../Model/Author')



const AuthorController = async(req, res) => {
  try {
    const author = new Author(req.body)

    await author.save()
    res.status(201).json({
        success : true,
        data : author
    })
  } catch (error) {
    console.log(error);
    res.status(500).json({
        success : false,
        message : "something went wrong"
    })

  }
}

const BookController = async(req, res) => {
  try {
     const books = new Book(req.body)

    await books.save()
    res.status(201).json({
        success : true,
        data : books
    })
  } catch (error) {
    console.log(error);
    res.status(500).json({
        success : false,
        message : "something went wrong"
    })

  }
}

const getBookById = async(req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate('author')
    if (!book) {
      return res.status(404).json({
        success : false,
        message : "Book not found"
      })
    }
    res.status(200).json({
        success : true,
        data : book
    })
  } catch (error) {
    console.log(error);
    res.status(500).json({
        success : false,
        message : "something went wrong"
    })

  }
}
const getBookswithAuthor = async (req, res) => {

  try {
    
    const books = await Book.findById(req.params.id).populate('author') //populate will replace author reference with the actual author document. it will give the actual author object(author infomations)
    console.log('Book found:', books);

    if(!books) {
        return res.status(404).json({
            success : false,
            message : "Book not found"
        })
    }
    res.status(200).json({
        success : true,
        data : books
    })
  } catch (error) {
     console.log(error);
    res.status(500).json({
        success : false,
        message : "something went wrong"
    })
  }
}

module.exports = {
    AuthorController,
    BookController,
    getBookswithAuthor,
    getBookById
}