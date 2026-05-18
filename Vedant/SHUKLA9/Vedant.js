//models >folder>user
const mongoose=require("mongoose");
// user.models =>schema+model
const shuklaVedant=new mongoose.Schema({
    first_name:{
        type:String,
        required:true,
    },
    last_name:{
        type:String,
    },
    email:{
required:true,
type:String,
Unique:true,
    },
    job_status:{
        type:String,
        required:true,
    },
    designation:{
        type:String,
        required:true,
    },
    // {
    //     Timestamps:true
    // }

},{
timestamps:true})
const Vedant=mongoose.model("vedant",shuklaVedant);
module.exports=Vedant;