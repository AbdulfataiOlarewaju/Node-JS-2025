
const express = require("express")
const authmiddleware = require("../middleware/auth-middleware")
const adminMiddleWare = require("../middleware/admin-middleware")

const router = express.Router()

router.get('/welcome', authmiddleware, adminMiddleWare, (req, res)=> {
    res.json({
        message: 'welcome to admin page' 
    })
})


module.exports = router 