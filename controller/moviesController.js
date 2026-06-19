const Movie = require("../models/movies")
const cloudinary = require("cloudinary").v2

cloudinary.config({
    cloud_name:"dy9zlgjh6",
    api_key:"334522566114225",
    api_secret:"dJEsupEKVMv7i27GTGnRVsIy9fM"
})



exports.addmovie = async (req,res)=>{
try{

  const result = await cloudinary.uploader.upload(
    req.file.path,
    {
        folder: "store"
    }
  )

 const movie = await Movie.create({
    moviename:req.body.moviename,
    cast:req.body.cast,
    description:req.body.description,
    image:result.secure_url
 });

 res.status(201).json({
    message: "movies added",
    movie
 })

}catch(err){
res.status(500).json({
    message: err,
    
 })
}
}

exports.getall = async (req,res)=>{
    
    try{

        const movie = await Movie.find()
        res.status(201).json({
    message: "details of movies ",
    movie
 })

    }catch(err){
res.status(500).json({
    message: err,
    
 })
}
}

exports.getbyid = async (req,res)=>{
    
    try{

        const movie = await Movie.findById(req.params.id)

        res.status(201).json({
    message: "details of movies ",
    movie
 })

    }catch(err){
res.status(500).json({
    message: err,
    
 })
}
}