//midllewares-folder
//index-file
//since midlleware looks bad to handle
const fs=require("fs")
function logReqRes(filename){
    return (req,res,next)=>{
        fs.appendFile(filename,`\n${Date.now()}:${req.ip} ${req.method}: ${req.path}\n`,
        (err,data)=>{
            next();
        }
    )
    }
}

module.exports={
    logReqRes,
}
//const router=XPathExpression.Router()

// on logReqRes(filename){
//     return (req,res,next)=>{
//         fs.appendFile(filename,ow()}:${req.ip} ${req.method}:${req.path}\n`,(err,data)=>{
//             next();
//         }
//     );
//     }
// }
//function VedShLa(lastname){
//return (req,res,next)=>{
    //fs.appendFile{lastname(replacing)e.now():${req.ip}  ${req.path} ${req.mathod}\n`,(err,data)=>{
       //ext();
  //}
 //module.exports=router;
//}

// module.exports={
//     VedShuKL,//loReqres logReqRes
// }
// //module.exports=VedShuKL;
// module.exports=vedShu;