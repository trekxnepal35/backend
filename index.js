import express from 'express'
const app = express()
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import connectDB from './connectDB.js'
import userModel from './models/userModel.js';
import productsModel from './models/productsModel.js'
import verifyAccess from './verifyAccess.js'
import trackModel from './models/trackModel.js'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import {fileURLToPath} from 'url'

import registerRouter from "./routes/register.js"
import productRouter from './routes/productController.js'

dotenv.config();

const PORT = process.env.PORT || 3001;

// ------------------------------------
// __dirname
// ------------------------------------

const __filename =
  fileURLToPath(import.meta.url);

const __dirname =
  path.dirname(__filename);


connectDB();

// Middleware


app.use(express.json())
app.use(cors())

app.use(cors({
    origin: [
        "https://my-nutrify.netlify.app"
       
    ],
    credentials: true
}));

const JWT_secretKey = process.env.JWT_secretKey

// ------------------------------------
// Static uploads
// ------------------------------------

app.use(
    "/uploads",
    express.static(
      path.join(
        __dirname,
        "uploads"
      )
    )
  );
  
  
  // ------------------------------------
  // Routes
  // ------------------------------------
  
  app.use("/", registerRouter);
app.use("/api/products", productRouter)


// Getting all Product
app.get("/product", verifyAccess, async (req, res) => {

    try {
        let allProduct = await productsModel.find()
        res.send(allProduct)
    }
    catch {
        res.status(500).send({ message: "Server error gettomg all Product" })
    }

})

// Test API

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "API is running"
    });
});

// Getting Single Product
app.get("/product/:name", verifyAccess, async (req, res) => {
    const productName = req.params.name

    try {
        let singleProduct = await productsModel.find({ name: { $regex: productName, $options: 'i' } })

        res.send(singleProduct)
    }
    catch {
        res.status(500).send({ message: "Server error gettomg all Product" })
    }

})

// Track Food eaten by user

app.post("/track", verifyAccess, async (req, res) => {
    const trackData = req.body
    try {
        let tData = await trackModel.create(trackData)
        res.send({ message: "Added track successfully" })
    }
    catch {
        res.status(500).send({ message: "Server error tracking Foods" })
    }
})
// Getting Track Food eaten by user

app.get("/track/:id/:date", verifyAccess, async (req, res) => {
    const trackId = req.params.id;
    // const today = new Date().toISOString().split("T")[0];
    const todayDate = req.params.date;
    if (todayDate) {
        console.log("Same date", todayDate);
    }
    try {
        let tData = await trackModel.find({ userId: trackId, eatenDate: todayDate }).populate({ path: 'userId', select: 'user email' }).populate("productId")
        res.send(tData)
    }
    catch (err) {
        console.log(err)
        res.status(500).send({ message: "Server error getting tracking Foods" })
    }
})


// Register User Endpoint [POST]



// User Login [POST]
app.post("/login", async (req, res) => {
    let loginData = req.body;

    // Check if the body or expected property is missing
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
            status: "fail",
            message: "Bad Request: Request body is missing or empty."
        });
    }


    try {
        let lData = await userModel.findOne({ email: loginData.email })
        bcrypt.compare(loginData.password, lData.password, (err, success) => {
            if (success === true) {

                jwt.sign(loginData.email, JWT_secretKey, (err, token) => {
                    if (!err) {
                        res.send({ token: token, id: lData._id, userName: lData.user, picture: lData.picture, message: "Login successfull" })
                    }
                    else {
                        res.send({ message: "Error Generating  Token" })
                    }
                })
            }
            else {
                res.send({ message: "Wrong Password" })
            }
        })

    }
    catch (err) {
        console.log(err)
        res.status(401).send({ message: "Email is not exist" })
    }
})


// Server Connection

app.listen(PORT, () => {
    console.log("Server Up and Running at Port:", PORT)
})