
const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect('mongodb+srv://sakariyauabdulfatai2003_db_user:sakariyauabdulfatai2003_db_user2003@cluster0.ft0hqtv.mongodb.net/').then(() => {
    console.log('Connected to MongoDB')
}).catch((Error) => {console.log(Error);
})

// const useSchema = new mongoose.Schema({
//     name: String,
//     email: String,
//     age: Number,
//     isActive : Boolean,
//     tag : [String],
//     createdAt : {type: Date, default: Date.now}
// })

// // create a user model

// const User = mongoose.model('User', useSchema);

// async function runQueryExample() {
    
//     try {

//         // create a new user


//         const newUser =  await User.create({

//               name: 'ibrahim',
//     email: 'marufibrahim@gamil.com',
//     age: 25,
//     isActive : true,
//     tag : ['developer', 'designer'],
//         })

//     // const allUsers = await User.find({})

//     // console.log(allUsers)

//     // const getUsersOfActiveFalse = await User.find({isActive : true})
//     // console.log(getUsersOfActiveFalse);
    
//     //const getAbdulfataiUser = await User.findOne({name : 'abdulfatai'})

//    // console.log(getAbdulfataiUser); // fisrt abdulfatai

// //    const getLastcreatedUser = await User.findById(newUser._id)
    
// //    console.log(getLastcreatedUser);


//     // const selectedFields = await User.find().select('name email -_id');

//     // console.log(selectedFields);
    

//     // const deletedUser = await User.findByIdAndDelete(newUser._id);
    
//     // console.log(deletedUser)

//     const updateUser = await User.findByIdAndUpdate(newUser._id, {
//         $set : {age : 100}, $push : {tag : 'updated'}
//     }, {new : true})

//     console.log('updated user', updateUser);
    
   


//     // another way of creating ----
    
//     // const newUser = new User({

//     //           name: 'olarewaju',
//     // email: 'olarewajuabdulfatai20@gamil.com',
//     // age: 29,
//     // isActive : false,
//     // tag : ['developer',],
//     //     });

//     // await newUser.save()

//     //-----

//     // console.log('created new user', newUser);
    
    
//     } catch (error) {
//         console.log('error:', error);
        
//     }
//     finally {
//         await mongoose.connection.close()
//     }
// }
// runQueryExample();