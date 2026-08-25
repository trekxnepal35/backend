import mongoose from "mongoose";


const userSchema = mongoose.Schema({
   user:{
    type:String,
    required:true,
    trim:true
   },
   email:{
    type:String,
    required:true,
    unique: true,
    trim: true,
    lowarcase: true,
   },
   password:{
    type:String,
    required:true
   },
   age:{
    type:String,
    required:true,
    min:12
   },
   picture: {
      type: String,
      default: ""
   }
},{timestamps:true})

const userModel = mongoose.model("users",userSchema);
export default userModel;