require('dotenv').config()
const express = require('express');
const app = express()
const connectdb = require('./config/db')
const authroute = require('./router/authrouter');
const moviesroute = require('./router/moviesroute');

app.use(express.json())

const PORT = process.env.PORT || 3002;

connectdb()

app.use("/auth",authroute)
app.use("/api/movies",moviesroute)


app.get("/",(req,res)=>{
   res.send("server is working ")
})


//Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})




//update th data
app.put("/update/movies/:id",async (req,res)=>{
    
    try{

        const movies = await Movies.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
              new: true,
            runValidators: true,
            }
        )

        res.status(201).json({
    message: "details of movies updated",
    movies
 })

    }catch(err){
res.status(500).json({
    message: err,
    
 })
}
})

app.delete("/del/movies/:id",async (req,res)=>{
    
    try{

        const movies = await Movies.findByIdAndDelete(req.params.id)
        res.status(201).json({
    message: " deleted ",
   
 })

    }catch(err){
res.status(500).json({
    message: err,
    
 })
}
})


app.listen(3002,()=>{
    console.log("server started")
})
