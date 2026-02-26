const mongoose = require('mongoose')


const connectToDb = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('mongoDb connected successfully');
        
    } catch (error) {
        console.error('mongoDb connecton failed', error);
        process.exit(1)
    }
}
module.exports = connectToDb;   