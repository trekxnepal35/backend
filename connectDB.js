import mongoose from "mongoose";
import dotenv from 'dotenv'

dotenv.config({path:".env.local"})

const MONGODB_URI = process.env.MONGODB_URI;
const MongoDB = async ()=>{
    try{ await mongoose.connect(MONGODB_URI)
        console.log("MongoDB connected")

    }
    catch(err){
        console.log(err)
    }
}

export default MongoDB;