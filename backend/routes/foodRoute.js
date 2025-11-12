import express from "express";
import { addFood , listFood , removeFood } from "../controllers/foodController.js";
import multer from "multer";



const foodRouter =express.Router();
//image storage Engine
const storage=multer.diskStorage({
   destination:"uploads",
   filename:(req , file, cb)=>{
    return cb(null,`${Date.now()}${file.originalname}`)
   } 
});

const upload = multer({storage:storage})

 



foodRouter.post("/add",upload.single("image") ,addFood);
foodRouter.get("/list",listFood)
foodRouter.post("/remove",removeFood);


export default foodRouter;



// import express from "express";
// import { addFood } from "../controllers/foodController.js";
// import multer from "multer";
// import path from "path";

// const foodRouter = express.Router();

// // ---------------- Multer Storage Setup ----------------
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads"); // Make sure this folder exists
//   },
//   filename: (req, file, cb) => {
//     // Save file with timestamp + original name
//     const ext = path.extname(file.originalname);
//     const name = path.basename(file.originalname, ext);
//     cb(null, `${Date.now()}-${name}${ext}`);
//   },
// });

// // Multer instance
// const upload = multer({ storage: storage });

// // ---------------- Routes ----------------

// // Single image upload (field name MUST be 'image')
// foodRouter.post("/add", upload.single("image"), addFood);

// // Optional: temporary any-file upload (for testing)
// // foodRouter.post("/add", upload.any(), addFood);

// export default foodRouter;

