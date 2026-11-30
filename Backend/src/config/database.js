import mongoose from "mongoose"
import { config } from "../config/config.js"

export async function connectToDb(){
    await mongoose.connect(config.MONGO_URI)
    console.log("connect to DB");
    
}