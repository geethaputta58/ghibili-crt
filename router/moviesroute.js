const {addmovie,getall,getbyid} = require("../controller/moviesController")
const express = require("express")
const router = express.Router()
const multer = require("multer")
const auth = require('../middleware/authmiddleware')

const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
       cb(null,"uploads/");
    },
    filename:(req,file,cb)=>{
        cb(null, Date.now() + "-"+ file.originalname)
    }
})

const upload = multer({
    storage
})

router.post("/add/movie",upload.single("image"),addmovie)

router.get("/get/movies",getall)

router.get("/get/movies/:id",getbyid)

module.exports = router
