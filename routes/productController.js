
import upload from "../middleware/upload.js"
import productsModel from "../models/productsModel.js";
import verifyAccess from "../verifyAccess.js";
import express from 'express'
import uploadImage from "../utils/uploadImage.js";

const  router = express.Router()

router.post("/",upload.single("picture"), verifyAccess,async (req, res) => {
  
    try {

        const {
            name,
            carbohydrate,
            calories,
            protein,
            fiber,
            fat,
        } = req.body;
        console
        // Check product picture
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload product picture"
            });
        }
          // Upload image to Cloudinary
          const image = await uploadImage(
            req.file.buffer,
            "nutrition-app/products"
        );
     
        // Create product
        const product = await productsModel.create({
            name,
            carbohydrate,
            calories,
            protein,
            fat,
            fiber,

            // Store uploaded image path
            picture: image.secure_url,
        });

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            product
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Failed to create product",
            error: error.message
        });
    }
});
export default router;