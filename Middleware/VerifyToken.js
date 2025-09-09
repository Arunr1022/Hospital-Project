const jwt = require('jsonwebtoken');

const verifyToken = async(req,res,next) =>{
    const authHeaders = req.headers.authorization;

    if(!authHeaders || !authHeaders.startsWith("Bearer ")){
        return res.status(400).json({message : "No Token Provided"});
    }

    const token = authHeaders.split(" ")[1];

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.Users = decoded;
        next();
    }catch(err){
        res.status(500).json({message : err.message});
    }
}

module.exports=verifyToken;