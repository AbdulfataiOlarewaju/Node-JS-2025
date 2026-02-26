const User = require('../model/user')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')


// register logic

const registerUser = async(req, res)=>{
    try {
        // extract user info from our request body
        const {username, email, password, role} = req.body

        // check if the user is already registered in our database

        const checkIfExitUser = await User.findOne({$or: [{username}, {email}]})
        if(checkIfExitUser) {
            res.status(400).json({
                success : false,
                message : 'user already exits! try with different username or email' 
            })
        }
        // hased the password

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        // create new user

        const newlycreatedUser = new User({
            username,
            email,
            password : hashedPassword,
            role : role || 'user'
        })
       await newlycreatedUser.save()

       if(newlycreatedUser){
        res.status(201).json({
            success: true,
            message : 'user registerd successfully',    
            data : newlycreatedUser
        })
       } else {
        res.status(400).json({
            success : false,
            message : 'unable to register user! please try again'
        })
       }
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: 'some error occured',
            success : false
        })
        
    }
} 

const loginUser = async(req, res) =>{
    try {
        // extract user info from our request body
        const {username, password} = req.body
        
        // check if the user is already exits in our database
        const user = await User.findOne({username})
        if(!user){
            res.status(404).json({
                success: false,
                message: 'invalid credential'
            })
        }

        // check if password is matched with the hashed password

        const isMatchPassword = await bcrypt.compare(password, user.password)
        if(!isMatchPassword) {
             res.status(404).json({ 
                success: false, 
                message: 'password is incorrect'
            })
        }

        // create token
        const accessToken = jwt.sign({
            userId : user._id,
            username : user.username,
            role: user.role
        }, process.env.JWT_SECRETE_KEY, 
    {expiresIn : '15m'}) 

    res.status(200).json({
        success : true,
        message: 'logged in successfully',
        accessToken
    })
      
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: 'some error occured',
            success : false
        })
    }
}
// change password
const changePassword = async(req, res)=> {
    try {
        
        const userId = req.userInfo.userId;
        
        // extract old and new password from req body
        const {oldPassword, newPassword} = req.body; 
        
        // find the current logged in user by id
        const user = await User.findById(userId)
        if(!user) {
            return res.status(400).json({ 
                success : false,
                message : "user not found"
            })
        }
        // check if the entering password is matching with the old password
        const isMatchPassword = await bcrypt.compare(oldPassword, user.password)
        if(!isMatchPassword) {
            res.status(401).json({
                success : false,
                message: "the entered password is not matched with the old password"
            })
        }
        // hash the new password
        const salt = await bcrypt.genSalt(10)
        const hashedNewPassword = await bcrypt.hash(newPassword, salt)

        // update the password in db
        user.password = hashedNewPassword 
        await user.save() 

        res.status(200).json({
            success : true,
            message : "password changed successfully"
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: 'some error occured',
            success : false
        })
    }
}




module.exports = {registerUser, loginUser, changePassword} 