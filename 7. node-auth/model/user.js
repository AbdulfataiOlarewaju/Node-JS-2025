const mongoose = require('mongoose')


const UserSchema = new mongoose.Schema({
   username : { 
    type : String,
    required : true,
    unique : true,
   },
   email : {
    type : String,
    required : true,
    unique : true,
    trim : true,
    lowercase : true,
   },
   password : {
    type : String,
    required : true
   },
   role : {
    type: String,
    enum : ['user', 'admin' ], //only allowed user or admin
    default : 'user',
   }

   
}, {timeseries: true})

module.exports = mongoose.model('User', UserSchema)