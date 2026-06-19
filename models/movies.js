const mongoose = require("mongoose")

const Movieschema = new mongoose.Schema({

   moviename:{
        type:String,
    },
    cast:{
        type:Number
    },
    description:{
        type:String,
    },
    
})

module.exports = mongoose.model("movies",Movieschema)