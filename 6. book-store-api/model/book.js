const mongoose = require('mongoose')

const bookSchema = new mongoose.Schema({
   title : {
    type : String,
    required : [true, 'Book titile is required'],
    trim : true,
    maxLength : [100, 'Book title cannot be more than 100 characters']
   },
   author : {
    type : String,
    required : [true, 'Athor name is required'],
    trim : true,
    maxLength : [100, 'Book title cannot be more than 100 characters']
   },
   createdAt : {
    type : Date,
    default : Date.now 
   }
   
})

module.exports = mongoose.model('Book', bookSchema)