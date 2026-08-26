import express from "express";
import upload from "../middleware/upload.js"
import userModel from "../models/userModel.js";
import bcrypt from 'bcrypt'
import uploadImage from "../utils/uploadImage.js";


const router = express.Router();


// ------------------------------------
// POST /register
// ------------------------------------
//  router.post("/", (req,res)=>{
//   res.send("This is register page")
//  })
  router.post("/",

  upload.single("picture"),

    async(req, res) => {   

      // --------------------------------
      // Get form data
      // --------------------------------

      let {
        user,
        email,
        password,
        age,
      } = req.body;


      // --------------------------------
      // Required fields
      // --------------------------------

      if (
        !user ||
        !email ||
        !password ||
        !age
      ) {

        return res.status(400).json({

          success: false,

          message:
            "Please fill in all fields.",

        });

      }


      // --------------------------------
      // Age validation
      // --------------------------------

      if (Number(age) < 13) {

        return res.status(400).json({

          success: false,

          message:
            "You must be at least 13 years old.",

        });

      }


      // --------------------------------
      // General email validation
      // --------------------------------

      const emailRegex =
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;


      if (!emailRegex.test(email)) {

        return res.status(400).json({

          success: false,

          message:
            "Please enter a valid email address.",

        });

      }


      // --------------------------------
      // Check duplicate email
      // --------------------------------

      const existingUser =
        await userModel.findOne({
          email: email.toLowerCase(),
        });


      if (existingUser) {

        return res.status(400).json({

          success: false,

          message:
            "This email is already registered.",

        });

      }


      // --------------------------------
      // Check picture
      // --------------------------------

      if (!req.file) {

        return res.status(400).json({

          success: false,

          message:
            "Please upload a profile picture.",

        });

      }
      // Upload image to Cloudinary
      const image = await uploadImage(
        req.file.buffer,
        "nutrition-app/users"
    );

      // Bcrypt Password
      bcrypt.genSalt(10, (err, salt) => {
        if (!err) {
          bcrypt.hash(password, salt, async (err, phash) => {
            if (!err) {
             password = phash
              try {
                const newUser =
                  await userModel.create({
                    user: user,
                    email: email.toLowerCase(),
                    password: password,
                    age: Number(age),
                    picture:
                    image.secure_url,
                  });
                res.status(201).json({
                  success: true,
                  message:
                    "Registration successful.",
                  user: {
                    id: newUser._id,
                    user: newUser.user,
                    email: newUser.email,
                    age: newUser.age,
                    picture:
                    image.secure_url,
                  },
                });
              } catch (error) {

                console.error(
                  "Register error:",
                  error
                );
                res.status(500).json({
                  success: false,

                  message:
                    "Registration failed.",

                  error:
                    error.message,

                });

              }
            }
            else {
              res.status(500).send({ message: "Hashing Password Problem" })
            }
          })
        }
        else {
          res.status(500).send({ message: "bcrypt problem of password" })
        }
      })
    }
  );


export default router;