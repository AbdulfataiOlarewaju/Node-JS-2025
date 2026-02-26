const mongoose = require('mongoose')

const connnectToDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://sakariyauabdulfatai2003_db_user:sakariyauabdulfatai2003_db_user2024@cluster0.xbqothk.mongodb.net/')
        console.log('mongodb is connected successfully');
        
    } catch (error) {
        console.error('mongoDb connection failed'); 
        process.exit(1)
    }
}
module.exports = connnectToDB