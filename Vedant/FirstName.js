// const express = require("express");
// const git = require("./MOCK_DATA.json");
// const fs=require("fs");
//index.js
// const linkdin = express();
// const shukla = 8000;

// // Middleware=>ddleware functions are functions that have
// // access to the request object (req), the response object (res), and the next middleware function
// //Middleware functions can perform the following tasks:

// //Execute any code.
// //Make changes to the request and the response objects.
// //End the request-response cycle.
// //Call the next middleware function in the stack. 
// linkdin.use(express.json());
// linkdin.use(express.urlencoded({ extended: false }));
// //parse and add to body request(json/image file)
// //there also built in middleware present in markets that helps us to use at our code base
// // if we will turnoff the above plugin we know that we will get an undefined body
// //SO WHAT IS IT DOING IT JUST PARSES(REQUEST) THE FORM DATA(FRONTEND) TO THE BACKEND
// // parses the nest middleware at 139
// //next fun()->midleware is above one because only work
// //now that next ants another that are routes
// linkdin.use((req,res,next)=>{
//     //now when request comes to this it get blocked by get request all users
//     //postman where next fun was not called as all users not get returned
//     // next middleware get called
//     console.log("Contact to Vedant 8");
//     req.mailOnMyid="vedantshukla.er";
//     //even I can put up the credidt card credentials 
//     // of a user and fetch it up from the database whichever i want
//     //mailOnMyid->username
//    // next();
//    next();
//    // return res.end("connect");
//     // so 1 only blocked and never reached to next one
//     /// i want that it should get called so I implement
//  //   return res.json({follow:"Contact to Vedant 8"});//msg
//     //by this user is not able to excess the get request
//         //hello from middleware 1 holds the response as neither give the request nor take
//         // first middleware ran then it called an actual function to 159mthen response resolved
//         // from routes 156
// })
// linkdin.use((req,res,next)=>{
//     //console.log("Contact to Vedant 8.0",req.mailOnMyid);
//     fs.appendFile("ved.txt",${Date.now()}:${req.method}:${req.path}:${req.ip}\n,(err,data)=>{//log file
// next();
//     })
//     //simply if I will use it on 145 it will change here as well
//    // return res.end("connect");
//  //  next();
//    // return res.json("connect");
//    // midd 1 called 2
//    //midd 2 called next
//    // hence cycle got ended
//    //return res.end("connect");
// //unctions are functions that have access to the request object (req), the response object (res), and the next middleware function in the application’s request-response cycle.
// // The next middleware function is commonly denoted by a variable named next.
// //Execute any code.
// //Make changes to the request and the response objects.
// })
// //internally
// //PARSES THE FORM DATA

// // Routes
// linkdin.get("/api/git", (req, res) => {//send to all users as json
//     console.log("I am a software dev",req.mailOnMyid);
//     //I am a software dev->I AM IN GET ROUTE
//    // res.setHeader("profileInfo","Vedant Shukla");//custom headers rest are built in
//    //always add x to custom headsers just  like express at postman 
//    res.setHeader("x-profileInfo","Vedant Shukla");
//   // console.log(req.headers);
//     return res.json(git);
// });

// linkdin.get("/git", (req, res) => {
//     //middleware denied request from 139
//     const vedWeb = `<ul>
//     ${git.map((hub) => <li>${hub.id}</li>).join("")}
//     </ul>`;
//     res.send(vedWeb);
// });

// linkdin.get("/api/git/:id", (req, res) => {
//     const id = Number(req.params.id);
//     const hub = git.find((hub) => hub.id === id);
//     if (!hub) return res.status(404).json({ message: "User not found" });
//     return res.json(hub);
// });

// linkdin.post("/api/git", (req, res) => {
//     const body = req.body;
//     if(!body || !body.designation || !body.last_name || !body.email || !body.jobStatus){
//         return res.status(400).json({resume:"Ready for every postings"});
//     }
//     //EXAMPLE FOR BAD REQUEST
//    // if(!body|| !body.last_name|| !body.designation|| !body.jobStatus|| !body.email){
//       //  return res.status(400).json({resume:"Ready for all postings"});
//     //}
//    // console.log("Body received:", Body);
//    git.push({...body,id:git.length+1});
//    //id is given by us
//    //but at real time it is given by db as mongo
//    //although logic is same as email validation
//    //here we are adding the data of my form by implementing ids
//    //becuse id cannoot be fetched directly thats why we defined 
//    //the length also and +1 as I was adding the new id.
//    fs.writeFile("./MOCK_DATA.json",JSON.stringify(git),(err,data)=>{
//     // then insertion query 
//     // writing the data to my mock file by body of postman.
//    // return res.json({ course: "appearing", data: body });
//  //  return res.json({course:"appearing",id:git.length+1});
//  // response of id returned by user
//  return res.status(201).json({course:"appearing",id:git.length});//ctrl s rstart on own terminal
//    })
//    // return res.json({ course: "appearing", data: Body });
// });

// linkdin.patch("/api/git/:id", (req, res) => {
//     //const ved=req.ved;
//     //console.log(...ved,id:git.length+1)
//   //  const ved=req.ved;
// //  const vedu=req.vedu;
// //  git.push({...vedu,id:git.length+1}
// //    return res.json({course:appearing,git.length})
// //  );
// //const vedu=req.vedu;
// //git.push({...vedu,id:git.length+1});
// const body=req.body;
// //onsole.log(...body,id:git.length+1);
// git.push({...body,id:git.length+1});
// fs.writeFile("./MOCK_DATA.json",JSON.stringify(git),(err,data)=>{
//     return res.json({jobStatus:"openToWork"});
// })



//    // git.push(...ved,id:git.length+1)
//     //return res.json({ course: "appearing" });
// });

// linkdin.delete("/api/git/:id", (req, res) => {
//     const vedu=req.vedu;
//     git.push({...vedu,id:git.length+1});
//     fs.writeFile("./MOCK_DATA.json",JSON.stringify(git),(err,data)=>{
//         return res.json({jobStatus:"openTowork"});
//     })
//     //return res.json({ course: "appearing" });
// });

// linkdin
//     .route("/api/git/:id")
//     .get((req, res) => {
//         const id = Number(req.params.id);
//         const hub = git.find((hub) => hub.id === id);
//         if (!hub) return res.status(404).json({ message: "User not found" });
//         return res.json(hub);
//     })
//     .patch((req, res) => {
//         return res.json({ course: "appearing" });
//     })
//     .delete((req, res) => {
//         return res.json({ course: "appearing" });
//     });

// linkdin.listen(shukla, () =>
//     console.log(
//         "Server running on port" ${shukla})
// );
// //const express = require('express')
// //const app = express()

// //app.use((req, res, next) => {
//  // console.log('Time:', Date.now())
//  // next()
// //})?
// // const express = require('express')
// // const app = express()

// // app.get('/', (req, res) => {
// //   res.send('Hello World!')
// // })
// //hence this how we learn to use middlewares from
// // app.listen(300
// // const myHeaders = new Headers();

// // myHeaders.append("Content-Type", "text/xml");
// // myHeaders.get("Content-Type"); // should
// // let myHeaders = new Headers({
// //     "Content-Type": "text/xml",
// //   });
  
// //   // or, using an array of arrays:
// //   myHeaders = new Headers([["Content-Type", "text/xml"]]);
  
// //   myHeaders.get("Content-Type"); // should return
// linkdin.patch("/api/git/:id", (req, res) => {
//     const id = Number(req.params.id);
//     const hubIndex = git.findIndex((hub) => hub.id === id);
//     if (hubIndex === -1) return res.status(404).json({ message: "User not found" });

//     const updatedHub = { ...git[hubIndex], ...req.body };
//     git[hubIndex] = updatedHub;

//     fs.writeFile("./MOCK_DATA.json", JSON.stringify(git), (err) => {
//         if (err) return res.status(500).json({ message: "Failed to update the data" });
//         return res.json(updatedHub);
//     });
// });

// linkdin.delete("/api/git/:id", (req, res) => {
//     const id = Number(req.params.id);
//     const hubIndex = git.findIndex((hub) => hub.id === id);
//     if (hubIndex === -1) return res.status(404).json({ message: "User not found" });

//     git.splice(hubIndex, 1);

//     fs.writeFile("./MOCK_DATA.json", JSON.stringify(git), (err) => {
//         if (err) return res.status(500).json({ message: "Failed to delete the user" });
//         return res.status(204).end(); // No content after successful deletion
//     });
// // });
// const express = require("express");
// // const git = require("../MOCK_DATA.json");refactoring routes to check the entries injecting from database and performing operatins
// const fs = require("fs");

// //t shukVedan=require("./VEDANT9/Vedant")//user and user router

// //{}=>something(logReqRes)
// //nst require("./github")//middlewares(bydefault index file so no need to take)
// // const { logReqRes}=equire("./github/FirstName");//VedShuKLa 
// const {logReqRes}=require("./github/FirstName");
// //const router = express.router();
// const userRouter=require("./VEDANT9/Vedant");



// const {connectVedantProfile}=require('./connectToMe');
// connectVedantProfile("mongodb://127.0.0.1:27017/visit-linkdin-8")
// //const router=express.router()
// // const router = express.Router();
// // package
// // const mongoose=require("mongoose");


























// const { timeStamp } = require("console");
// const linkdin = express();
// const shukla = 8000;
// //schema dealing with usesrs
// //built schema as user schema
// //connection
// //mongoose//promise
// //console.log("connecting");
// //   mongoose.
// //   connect("mongodb://127.0.0.1:27017/visit-linkdin-8")//u tube app part 1
// //   .then(()=>console.log("vedant shukla connection to linkdin"))//mongodb connected
// //   .catch((err)=>console.log("vedant shukla profile error",err));//mongo error
  
//   //schema
// // const shuklaVedant=new mongoose.Schema({
// //     first_name:{
// //         type:String,
// //         required:true,
// //     },
// //     last_name:{
// //         type:String,
// //     },
// //     email:{
// //         type:String,
// //         unique:true,
// //         required:true,
// //     },
// //     job_status:{
// //         type:String,
// //         required:true,
// //     },
// //     designation:{
// //         type:String,
// //         required:true,
// //     },
// //    // { timestamps:true}
// // },
// // {timestamps:true}
// // );
// // const Vedant=mongoose.model("vedant",shuklaVedant);
// // // Middleware
// linkdin.use(express.json());
// linkdin.use(express.urlencoded({ extended: false }));
// //linkdin.use(VedShuKLaa("ved.txt"));//app logReqRes->log.txt

// // First Middleware: Add custom data and log
// linkdin.use((req, res, next) => {
//     console.log("Contact to Vedant 4");
//     req.mailOnMyid = "vedantshukla.er";  // Custom request property
//     next();
// });

// // Second Middleware: Log request details to file
// linkdin.use((req, res, next) => {
//     const logData = `\n${Date.now()}:${req.method}:${req.path}:${req.ip}\n`;
//     fs.appendFile("ved.txt", logData, (err) => {
//         if (err) console.error("Error writing log:", err);
//         next();  // Proceed to the next middleware or route
//     });
// });

// // Routes

// // Get all users
// linkdin.get("/api/git", async(req, res) => {
//     const veds=await Vedant.find({})//allDBUsers
//    // console.log("I am a software dev", req.mailOnMyid);
//     res.setHeader("x-profileInfo", "Vedant Shukla");//x-myname
//     return res.json(veds);//,custome headers add always x above
// });

// // Get all users in HTML format
// linkdin.get("/git", async(req, res) => {//databse inserted prviously of users
//     const veds=await Vedant.find({})//allDBusers[User]
//     const vedWeb = `<ul>
//         ${veds.map((vedant) => `<li>${vedant.first_name}-${vedant.email}</li>`).join("")}
//     </ul>`;//appended the details of user
//     res.send(vedWeb);
// });

// // Get user by ID
// linkdin.get("/api/git/:id", async(req, res) => {
//    // const id = Number(req.params.id);//we were fetching by our own
//    const vs=await Vedant.findById(req.params.id);//user
//   //  const hub = git.find((hub) => hub.id === id);
//     if (!vs) return res.status(404).json({message: "User not found" });
//     return res.json(vs);//user
// });

// // Add new user  and check everythinh is avaialable or not
// linkdin.post("/api/git", async(req, res) => {
//     const body = req.body;
//     if (!body || !body.first_name || !body.last_name || !body.email || !body.job_status || !body.designation) {
//         return res.status(400).json({ resume: "Ready for every postings" });
//     }
//    const name= await Vedant.create({//result and user (mongoose.model)
//     first_name:body.first_name,
//     last_name:body.last_name,//gender
//     email:body.email,
//     job_status:body.job_status,
//     designation:body.designation,//job tutle
// // return res.status(201).json({offer:"accepted"});creaion cmpleted
//     })
//     return res.status(201).json({offer:"accepted"})//msg:success create the user after returning
//     console.log("name",name);
// // git.push({...body,id:git.length+1});
// // fs.writeFile("./MOCK_DATA.json",JSON.stringify(git),(err,data)=>{
// //     return res.status(201).json({profile:"visited",id:git.length})
// // )};
// });

// // Update user by ID (PATCH)
// // linkdin.patch("/api/git/:id", (req, res) => {
// //    const id = Number(req.params.id);
// //     const userIndex = git.findIndex((hub) => hub.id === id);
// //     if (userIndex === -1) {
// //         return res.status(404).json({ message: "User not found" });
// //     }

// //     const body = req.body;
// //     git[userIndex] = { ...git[userIndex], ...body };

// //     fs.writeFile("./MOCK_DATA.json", JSON.stringify(git), (err) => {
// //         if (err) return res.status(500).json({ message: "Error saving data" });
// //         return res.json({ message: "User updated" });
// //     });
// // });

// // Delete user by ID
// // linkdin.delete("/api/git/:id", (req, res) => {
// //     const id = Number(req.params.id);
// //     const userIndex = git.findIndex((hub) => hub.id === id);
// //     if (userIndex === -1) {
// //         return res.status(404).json({ message: "User not found" });
// //     }

// //     git.splice(userIndex, 1);  // Remove the user from the array
// //     fs.writeFile("./MOCK_DATA.json", JSON.stringify(git), (err) => {
// //         if (err) return res.status(500).json({ message: "Error saving data" });
// //         return res.json({ message: "User deleted successfully" });
// //     });
// // });

// // Route for GET, PATCH, DELETE with :id
// //const git=""
// linkdin
//     .route("/api/git/:id")
//     // .get((req, res) => {
//     //     const id = Number(req.params.id);
//     //     const hub = git.find((hub) => hub.id === id);
//     //     if (!hub) return res.status(404).json({ message: "User not found" });
//     //     return res.json(hub);
//     // })
//     .patch(async(req, res) => {
//         //const id = Number(req.params.id);
//        // const userIndex = git.findIndex((hub) => hub.id === id);
//        // if (userIndex === -1) {
//           //  return res.status(404).json({ message: "User not found" });
//       await Vedant.findByIdAndUpdate(req.params.id ,{last_name:"SHUKLA"})
//      // await Vedant.findByIdAndUpdate(req.params.id,{lastname:"chanded"})
//      // return res.status(2.json; 
//      return res.json({status:"visited"})//success
//     })


//       //  const body = req.body;
// //       git[userIndex] = { ...git[userIndex], ...body };

// //       fs.writeFile("./MOCK_DATA.json", JSON.stringify(git), (err) => {
// //           if (err) return res.status(500).json({ message: "Error saving data" });
// //           return res.json({ message: "User updated" });
// //       });
// //   })
//     .delete(async(req, res) => {
//         await Vedant.findByIdAndDelete(req.params.id)//params
//         return res.json({status:"visited"});//success
//     })
//     //     const id = Number(req.params.id);
//     //     const userIndex = git.findIndex((hub) => hub.id === id);
//     //     if (userIndex === -1) {
    //         return res.status(404).json({ message: "User not found" });
    //     }

    //     git.splice(userIndex, 1);
    //     fs.writeFile("./MOCK_DATA.json", JSON.stringify(git), (err) => {
    //         if (err) return res.status(500).json({ message: "Error saving data" });
    //         return res.json({ message: "User deleted successfully" });
    //     });
    // });
// linkdin.use("/Vedant",cingChannel.traceSync (node:diagnostics_channel:322:14)
// at wrapModuleLoad (node:internal/modules/cjs/loader:217:24)
// at Module.require (node:internal/modules/cjs/loader:1335:12)
// at require (node:internal/modules/helpers:136:16)
// at Object.<anonymous> (C:\Vedant\Vedant\FirstName.js:227:18)
// at Module._compile (node:internal/modules/cjs/loader:1562:14)
// at Object..js (node:internal/modules/cjs/loader:1699:10)
// at Module.load (node:internal/modules/cjs/loader:1313:32) {
// code: 'MODULE_NOT_FOUND');//user request then use it
// // linkdin.listen(shukla, () =>
//     console.log(`Server running on port ${shukla}`)
// );
//module.exports=router;
// // linkdin.use(vedShukLaa("ved.txt"));//logReqRes
// linkdin.use(logReqRes("log.txt"));
// linkdin.use("/Vedant",userRouter);
// //console.log(typeof userRouter); // should say 'function' (because routers are middleware functions)

// module.exports = linkdin;
// //console.log(typeof VedShuKL("ved.txt"))
// linkdin.listen(shukla,()=>console.log(`vedant shukla is active ${shukla}`))
// Import Express and other dependencies
const express = require("express");
const fs = require("fs");
const { logReqRes } = require("./github/FirstName");
const userRouter = require("./VEDANT9/Vedant");
const { connectVedantProfile } = require('./connectToMe');

const linkdin = express();
const shukla = 8000;

// Connect MongoDB
// connectVedantProfile("mongodb://127.0.0.1:27017/visit-linkdin-8").then()=>({

// })
//     console.log("vedant loves mongo");
// }
connectVedantProfile("mongodb://127.0.0.1:27017/visit-linkdin-8").then(()=>
    console.log("VEDANT LOVES MONGO"))
// Middleware
linkdin.use(express.json());
linkdin.use(express.urlencoded({ extended: false }));
linkdin.use(logReqRes("log.txt"));

// ROUTER MOUNTED HERE CORRECTLY
linkdin.use("/api/Vedant", userRouter);//REGISTERED THE REQUEST TO USE IF IT COMES UPON THEN USE IT
//can get changed /api/users in a single handedly
//start app
// Server start
linkdin.listen(shukla, () =>
  console.log(`Vedant Shukla is active on port ${shukla}`)
);

// Export the Express app — NOT the router
module.exports = linkdin;// EXECUTION STARTED SUCESSFULLYBUG RESOLVES

