const express = require('express');
const authmiddleware = require("../middleware/auth-middleware")
const adminMiddleWare = require("../middleware/admin-middleware")
const uplaodMiddleware = require("../middleware/upload-middleware")
const {uplaodImageController, geAllImagesController, deleteImageController} = require('../controllers/ImageController')


const router = express.Router(); 
  
//  uplaod image
// router.post('/upload', ) 
// fisrt  we need to protect this route by calling both auth-middlewara and admin-middleware

// router.post('/uplo-ad', authmiddleware, adminMiddleWare)

// let say we need to store the images locally using multer so we

router.post('/upload', authmiddleware, adminMiddleWare, uplaodMiddleware.single('image'), uplaodImageController)

// get all the images
router.get('/get', authmiddleware, geAllImagesController) 

// delete a specific image
router.delete('/delete/:id', authmiddleware, adminMiddleWare, deleteImageController)

module.exports = router;