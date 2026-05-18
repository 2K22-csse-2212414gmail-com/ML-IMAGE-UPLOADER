//routes> folder> || user> file
const express=require("express");
const {handleShukVedantLink,handlefindMyLink,handlefindMyNewname, handleRemoveAbhay,handleVedantShuklaProfile}=require("../LINKDINID/Vedant")//IMPORTING CONTROLLERS MODULE ALONG WITH ITS FILE
//CONST{GEThandleallusers}=require('../controllers/user');sinle function will work only
const Vedant = require("../SHUKLA9/Vedant");//importing functions  as it 
// whole submerged into get user be id(functions)
//handle->refactor
const router=express.Router();//routr of an express
//const userRouter=require("./routes/git");
//import

// router.get("/api/git",async(req,res)=>{
//     const veds=await Vedant.find({});
//     const vedWeb=`<ul>
//         ${
//             veds
//             .map((vedant)=>`<li>${vedant.first_name}-${vedant.email}</li>`)
//             .join("")
//         }
//     </ul>`;
//     res.send(vedweb);

//});
// router.get("/api/git",async(req,res)=>{
//      const veds=await Vedant.find({})
//      return res.json(veds);
// })
// router.get("/api/get",async(req,res)=>{
//     const veds=await Vedant.find({})
//     return res.json(veds);
// })
// async("/",ShukVedantLink{

// })
//grouping routes(router.route("/").get(handleShukVedantLink).post(handleVedantShuklaProfile));//user router request pointed
//router.post("/api/git",)async(req,res)=>{
router.route("/").get(handlefindMyLink).post(handleVedantShuklaProfile)//registered from routes to implement
// individual functions for get and post to execute each fun at request
    
//}
// router
// .route("/api/git/:id")
router// routers
.route("/:id")//move to controllers
//handlers(controllers)
// .get(async (req,res)=>{
//     const vedant=await Vedant.findById(req.params.id);
//     if (!vedant) return res.status(404).json({error:"vedat not found"});
//     return res.json(vedant);
// })
.get(handlefindMyLink)
.patch(handlefindMyNewname)
.delete(handleRemoveAbhay)
.post(handleVedantShuklaProfile)
//.post(handleVedantShuklaProfile)
module.exports=router
// .patch(async(req,res)=>{
// await Vedant.findByIdAndUpdate(req.params.id,{last_name:"SHUKLA"})
// return res.json({status:"Visited"});
// })
// .delete(async(req,res)=>{
//     await Vedant.findByIdAndDelete(req.params.id);
//     return res.json({status:"Visited"});
// })
// router.post("/api/git/post",async(req,res)=>{
//     const body=req.body;
//     if(!body || !body.first_name || !body.last_name || !body.email || !body.job_status ||
//         !body.designation)
//         {
//             return res.status(400).json({resume:"ready for every postings"})
//         }
//         const name =await Vedant.create({
//             first_name:body.first_name,
//             last_name:body.last_name,
//             email:body.last_name,
//             job_status:body.last_name,
//             designation:body.designation,
//         })
//         return res.status(201).json({offer:"accepted"})
//})
//router.post("/",handleVedantShuklaProfile)//registered
// router.post("/" ,async(req,res)=>{
//     const body=req.body;
//     if(!body || !body.first_name || !body.last_name || !body.email|| !body.job_status, !body.designation)
//     {
//         return res.status(404).json({resume:"ready for every postings"})
//     }
//     const name=await Vedant .create({
//         first_name:body.first_name,
//         last_name:body.last_name,
//         email:body.email,
//         job_status:body.job_status,
//         designation:body.designation,
//     })
//     return res.status(201).json({offer:"accepted"});
// })
// module.exports=router;
