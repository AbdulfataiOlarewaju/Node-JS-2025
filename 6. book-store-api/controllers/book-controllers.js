const book = require("../model/book")


const getAllBooks = async(req, res)=> {
    try {
        const allbooks = await book.find({})
        if(allbooks.length > 0) {
            res.status(200).json({
                success : true,
                data : allbooks,
                message : 'All books fetched successfully'
            })
        }else {
            res.status(400).json({
                success : false,
                message : 'No book found'
            })
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success : false,
            message : 'Internal server error' 
        })
        
    }
}



const getSingleBooks = async(req, res)=> {
    try {
        const getCurentBookId = req.params.id
        const getDetailsBook = await book.findById(getCurentBookId)
        if(!getDetailsBook){
            res.status(404).json({
                success : false,
                message: 'book with current id is not found'
            })
        } res.status(200).json({
                success : true,
                data : getDetailsBook
            })
    } catch (error) {
         console.log(error);
        res.status(500).json({
            success : false,
            message : 'Internal server error' 
        })
    }
}


const AddNewBook = async(req, res)=> {
    try {
        const BookFormData = req.body
        const newBook = await book.create(BookFormData)
        if(newBook) {
            res.status(201).json({
                success : true,
                Message : 'book created successfully',
                data : newBook
            }) 
        }
    } catch (error) {
         console.log(error);
        res.status(500).json({
            success : false,
            message : 'Internal server error' 
        })
        
    }
}


const updateBook = async(req, res)=> {
    try {
        const updateFormData = req.body
        const BookToUpdateId = req.params.id
        const updatedBook = await book.findByIdAndUpdate(BookToUpdateId, updateFormData, {new : true})
        if(!updatedBook){
           res.status(404).json({
                success : false,
                message : 'book not found'
            })
        }
        res.status(200).json({
            success : true,
            message : 'book updated successsfully',
            data : updatedBook
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success : false,
            message : 'Internal server error' 
        })
    }
}

const deleteBook = async(req, res)=> {
    try {
        const getCurentBook = req.params.id
        const deletedBook = await book.findByIdAndDelete(getCurentBook)
        if(!deletedBook){
           res.status(404).json({
                success : false,
                message : 'book not found'
            })
        }
        res.status(200).json({
            success : true,
            message : 'book deleted successsfully',
            data : deletedBook
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success : false,
            message : 'Internal server error' 
        })
    } 
}

module.exports = {
    getAllBooks,
    getSingleBooks,
    AddNewBook,
    updateBook,
    deleteBook
}