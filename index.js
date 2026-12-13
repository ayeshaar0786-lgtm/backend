import express from "express"

const app=express()

app.get("/",(req,res)=>{
   try{
    res.status(200).json({
        messege:"This is GET API and running"
    })
   }
   catch(err){
    res.status(500).json({
        messege:"Something Went Wrong"
    })
   }

})

app.listen(5050,()=>{
    console.log("I am running Successfully Port 5050")
    })