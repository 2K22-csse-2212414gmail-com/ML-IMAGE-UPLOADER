//connection file
const mongoose=require("mongoose");

async function connectVedantProfile(url){
    return mongoose.connect(url);// connectMongoDb
}

module.exports={
    connectVedantProfile,// connn mongdb
}// we are xporting the whole database code by replecing other file
//making the function and inserting the url for connectioon