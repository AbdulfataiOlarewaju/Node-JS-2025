
const Image = require('../model/Image.js');
const { uploadToCLoudinary } = require('../helper/CloudinaryHelper.js');
const fs = require('fs');
const cloudinary = require('../config/cloudinary.js')

const uplaodImageController = async(req, res) => {
    try {
        // check if file is missing in req body
        if(!req.file){
            res.status(400).json({
                success : false,
                message : 'Image file is missing! please upload an image'
            })
            
        }
        // uplaod image to cloudinary
        const {url, publicId} = await uploadToCLoudinary(req.file.path)

        // save image url and publicId along with the uploaded to db
        const newIyUploadedImage = new Image({
            url,
            publicId,
            uploadedBy : req.userInfo.userId
        })

        await newIyUploadedImage.save();

        res.status(201).json({
            success: true,
            message : 'Image uploaded successfully',
            image : newIyUploadedImage
        })
        console.log(newIyUploadedImage); 
        fs.unlinkSync(req.file.path); // delete the local file after upload

    } catch (error) {
        console.log(error);
        res.status(500).json({message : 'Internal server error', success : false})
        
    }
    
    
}

const geAllImagesController = async(req, res) => {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) //|| 2;
            const skip = (page -1) * limit;
            const totalImages = await Image.countDocuments();
            const totolPages = Math.ceil(totalImages/limit)

            const shortBy = req.query.shortBy || 'createdAt'; 
            const shortOder = req.query.shortOder === 'asc' ? 1 : -1;

            const shortObj =[];

             shortObj[shortBy] = shortOder;
            const images = await Image.find().sort(shortObj).skip(skip).limit(limit);
            if(images){
                res.status(200).json({
                    success : true,
                    constpage : page,
                    totolPages : totolPages,
                    totalImages : totalImages,
                    message : 'Images fetched successfully',
                    data : images
                })
            }
        } catch (error) {
            console.log(error);
        res.status(500).json({message : 'Internal server error', success : false})
        }
    }
    // delete a specific image image


const deleteImageController = async(req, res)=> {
    try {
        // get the current id of the specific image to be deleted
        const getCurrentImageId = req.params.id;

        // get the id of the admin who is trying to delete the image if  he/she is thr one that uploaded the image
        const userId = req.userInfo.userId;

        // find the image by id 
        const image = await Image.findById(getCurrentImageId)

        if(!image){
            res.status(404).json({
                success : false,
                message : 'image not found'
            })
        }

        // check if the admin who is trying to delete the image is the one that uploaded the image
        if(image.uploadedBy.toString() !== userId){
            res.status(403).json({
                success : false,
                message : 'you are not authorized to delete this image because you are not the one who uploaded it'
            })
        }
        // delete image from cloudinary
        await cloudinary.uploader.destroy(image.publicId)

        // delete image from db
        await Image.findByIdAndDelete(getCurrentImageId)

        res.status(200).json({
            success : true,
            message : 'image deleted successfully'
        })
        
    } catch (error) {
         res.status(500).json({
            message: 'some error occured',
            success : false
        })
    }
}

module.exports = {
    uplaodImageController,
    geAllImagesController,
    deleteImageController
}
 
// 68f76cf4665859b1d622c6a5  