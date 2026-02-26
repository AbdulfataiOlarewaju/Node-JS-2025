


const isAdminUser = (req, res, next)=>{
   if(req.userInfo.role !== 'admin'){
    res.status(403).json({
        success : false,
        message : 'access denied! only admin can access this page'
    })
   }
   next()
}

module.exports = isAdminUser