
const express = require('express')
const {loginUser, registerUser, changePassword} = require('../controllers/auth-controller')
const authmiddleware = require('../middleware/auth-middleware')

const router = express.Router()





router.post('/register', registerUser)


// login user 
router.post('/login', loginUser)  
 
 
// chaged password
router.post('/change-password', authmiddleware, changePassword)

module.exports = router  