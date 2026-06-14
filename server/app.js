const express=require("express")
const cors=require('cors')
const app=express()
app.use(express.json())
app.use(cors())

const menRouter = require("./routes/menRoute/menRouter");
const womenRouter = require("./routes/womenRoute/womenRouter");
const kidRouter = require("./routes/kidRoute/kidRouter");
const homeRouter = require("./routes/homeRoute/homeRouter");
const OthersRouter = require("./src/routes/otherRoute/otherRouter")

app.use("/",menRouter)
app.use("/",womenRouter)
app.use("/",kidRouter)
app.use("/",homeRouter)
app.use("/",OthersRouter)

app.get("/",(req,res)=>{
     
    res.send("every thing is good")

})

app.post("/men", (req, res) => {
  res.send("POST men working");
});


module.exports=app