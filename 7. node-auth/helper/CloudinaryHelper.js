const cloudinary = require('../config/cloudinary') 

const uploadToCLoudinary = async(filePath)=> {

   try {
     const result = await cloudinary.uploader.upload(filePath)

    return {
        url : result.secure_url,
        publicId : result.public_id
    }
   } catch (error) {
    console.error('error while uplaoding to cloudinary! please try again', error);
    throw new Error('cloudinary upload failed')
    
   }
}

module.exports = {
  uploadToCLoudinary, 
} 