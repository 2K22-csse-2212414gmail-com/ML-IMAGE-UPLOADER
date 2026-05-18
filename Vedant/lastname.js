const express=require("express");
const linkdin=express();
const mongoose=require("mongoose");
const {schema}=mongoose;
linkdin.use(express.json());
mongoose.connect(" mongodb://127.0.0.1:27017/visit-linkdin-4",{
    useNewUrlParser:true,
    useUnifiedTopology:true,
})

const ve=new Schema({
    name:String,
    email:String,
    id:Number,
},{versionKey:false})
const veeda=mongoose.model("vs",ve);
linkdin.post("/post",async(req,res)=>{
    console.log("vedant inside ved");

    const name=new veeda({
        name:req.body.name,
        email:req.body.email,
        id:req.body.id,
    });
    const v=name.save();
    res.send("connected");
});
linkdin.get("/visit",(req,res)=>{
    veeda.find((err,val)=>{
        if(err)
        {
            console.log(err)
        }else{
            return res.json(v);
        }
    })
})
const express-