import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

const JWT_secretKey = process.env.JWT_secretKey;


export default function verifyAccess(req, res, next) {
  


  if (req.headers.authorization !== undefined) {
    const tokenData = req.headers.authorization.split(" ")[1];

     jwt.verify(tokenData, JWT_secretKey, (err, success) => {
   
        if (!err) {
          next()
        }
        else {
          res.send({ message: "Invalid Token " })
        }
      })

    }      

    else {
    res.send({ message: "Send the Token" })
  }



}