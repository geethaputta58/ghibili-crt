const jwt = require('jsonwebtoken');

const auth = async(req,res,next)=>{

try{
    let token = req.header("Auth")

if(!token){
return res.status(401).json({
    message:"login first"
})
}

if(token.startsWith("Bearer ")){
    token = token.slice(7);
}

const decode = jwt.verify(
    token,
    "mykeypswrd"
);

req.user= decode;
next();

}catch(err){
    console.log(err)
    return res.status(401).json({
        message:"Invalid or expired token"
    })
}
}

module.exports  = auth