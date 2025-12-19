const express=require("express")
const cors=require("cors")

const app=express()
app.use(cors())
app.use(express.json())

let responses=[]

app.post("/responses",(req,res)=>{
    const data=req.body
    data.timestamp=new Date().toLocaleString()
    responses.push(data)
    res.json({message:"Response saved"})
})

app.get("/responses",(req,res)=>{
    res.json(responses)
})

const PORT=5000
app.listen(PORT,()=>{
    console.log("Server running on port",PORT)
})
