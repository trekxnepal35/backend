import mongoose from "mongoose";

const trackSchema = mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:true
    },
    productId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"products",
        required:true
    },
    details:{
        calories:{
            type:Number,
            required:true
        },      
        carbohydrate:{
            type:Number,
            required:true
        },
        fat:{
            type:Number,
            required:true
        },
        fiber:{
            type:Number,
            required:true
        },
        protein:{
            type:Number,
            required:true
        }
    },
    eatenDate:{
        type:String,
        default:()=> new Date().toISOString().split("T")[0]
    },
    quantity:{
        type:Number,
        required:true
    },
    price:{
        type:Number,
        required:true
    }
},{timestamps:true})

const trackModel = mongoose.model("tracks",trackSchema)

export default trackModel;