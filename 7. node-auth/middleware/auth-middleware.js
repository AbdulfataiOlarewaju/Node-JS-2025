
const jwt = require("jsonwebtoken")

const authMiddleware = (req, res, next)=> {
    // console.log('auth-midddleware is getting called');

    const authheader = req.headers["authorization"];
    console.log(authheader);
    const token = authheader && authheader.split(" ")[1]

    if(!token){
        res.status(401).json({
            success : false,
            message : 'access denied! please login'
        })
    }

    // decode this token
    try {
        const decodedTokenInfo = jwt.verify(token, process.env.JWT_SECRETE_KEY)
        console.log(decodedTokenInfo);
        

        req.userInfo = decodedTokenInfo
        
         next()
    } catch (error) {
        res.status(500).json({
            success : false,
            message: 'access denied no token provided! please login' 
        })
    }
    
   
    
}
module.exports = authMiddleware