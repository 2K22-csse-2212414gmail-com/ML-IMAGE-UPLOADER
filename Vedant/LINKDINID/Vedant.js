//controllers=>folders
//users=>files

const Vedant = require("../SHUKLA9/Vedant");//moving out og the controllers or directory
// different isolated functions at controllers that is used by models
//attachments of functions to routes
async function handleShukVedantLink(req,res){//handleGetAllUsers
    const nameVedShukl=await Vedant.find({})//method
    return res.json(nameVedShukl);
}//allDbUsers
// export
// module.exports{
//     ShukVedantLink,
// }
// async function findMyLink(req,res){
//     const vedant=await Vedant.findById(req.params.id);
//     if (!vedant) return res.status(404).json({profile:"Veant not found"});
//    return res.status(200)

// }
async function handlefindMyLink(req,res){
   // const vedant=await Vedant.find(req.params.id);
   //const Vedant=await Vedant.findById(req.params.id)
   const vedant=await Vedant.findById(req.params.id);
    if (!vedant) return res.status(404).json({profile:"vedant not found"});
    return res.json(vedant);//getUserId user  User
}
async function handlefindMyNewname(req,res){
    await Vedant.findByIdAndUpdate(req.params.id, {lastname:"Shukla"});
   // return res.stjson;
   return res.json({profile:"visited"})
}
async function handleRemoveAbhay(req,res){
    await Vedant.findByIdAndDelete(req.params.id)
    return res.json({profile:"visited"})
}
async function handleVedantShuklaProfile(req,res){
    const body=req.body;
    if(!body ||  
        !body.first_name   
        || !body.last_name ||
         !body.email  || 
         !body.job_status ||
         !body.designation   
    )
    {
        return res.status(404).json({resume:"ready for every postings",
            //user:name
        });
    }
    const name=await Vedant.create({
        first_name:body.first_name,
        last_name:body.last_name,
        email:body.email,
        job_status:body.job_status,
        designation:body.designation
    })
  //  return res.status(201).json({profile:"visited",user:name})
    return res.status(201).json({profile:"visited",user:name})

}
module.exports={
    handleShukVedantLink,
    handlefindMyLink,
    handlefindMyNewname,
    handleRemoveAbhay,
    handleVedantShuklaProfile,
}// controllers always manupilate overmodels=>user cal router=>router call controllers=>change models
