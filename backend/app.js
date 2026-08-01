require("dotenv").config();

const express = require("express");

const app = express();

const mongoose= require("mongoose");

app.use(express.json());

const port =process.env.PORT||8000;

async function dbconnection() {
  
    try{
         await mongoose.connect(process.env.DB_URL);
         console.log("db work fine")
    }catch(error){
     console.log(error)
    }
}


dbconnection();

app.listen(port,()=>{
    console.log("i am here")
})