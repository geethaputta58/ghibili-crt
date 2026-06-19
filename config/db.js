const mongoose = require("mongoose")

const connectDb = async()=>{
 try{
await mongoose.connect("mongodb+srv://geethaputta_db_user:0258@cluster0.kxt5nzi.mongodb.net/?appName=Cluster0")
console.log("db connected")

}catch(err){
 console.log(err)
}
}

module.exports = connectDb;