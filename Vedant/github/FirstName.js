//midllewares-folder
//index-file
//since midlleware looks bad to handle
const fs=require("fs")

function logReqRes(lastname){//logReqRes filename
return (req,res,next)=>{//log txt
fs.appendFile(lastname,`\n${Date.now()}:${req.ip} ${req.method} ${req.path}\n`,(err,data)=>{
    next();
})
}
}
module.exports = {
    logReqRes,
    // some object
};

//