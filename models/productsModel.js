import mongoose from "mongoose";

const productsSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    carbohydrate:{
        type:Number,
        required:true
    },
    calories:{
        type:Number,
        required:true
    },
    fat:{
        type:Number,
        required:true
    },
    protein:{
        type:Number,
        required:true
    },
    fiber:{
        type:Number,
        required:true
    },
    picture:{
        type:String,
        default:""
    }
   
},{timestamps:true})

const productsModel = mongoose.model("products",productsSchema)

export default productsModel;