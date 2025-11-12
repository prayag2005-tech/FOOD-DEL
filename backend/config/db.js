import mongoose from "mongoose";

 export const connectDB=async () =>{
    await mongoose.connect('mongodb+srv://prayagdubey45_db_user:hellodatabase@cluster0.2urh7in.mongodb.net/food-del').then(()=>console.log("DB connected"));
}