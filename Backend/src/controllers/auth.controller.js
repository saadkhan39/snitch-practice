import { config } from "../config/config.js";
import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken"

async function sendTokenResponse(user,res,message){
    const token = jwt.sign(
        {id:user._id},
        config.JWT_SECRET,
        {expiresIn:"7d"}
    )

    res.cookie("token",token)

    return res.status(200).json({
        message:"user registered successfully",
        success:true,
        user:{
             id: user._id,
      email: user.email,
      contact: user.contact,
      fullname: user.fullname,
      role: user.role,
        }
    })
}

export async function register(req,res){
    const {fullname,email,contact,password,isSeller} = req.body

    const isUserAlreadyExists = await userModel.findOne({
        $or:[
            {contact},
            {email}
        ]
    })

    if(isUserAlreadyExists){
        return res.status(400).json({
        success: false,
        message: "User with this email or contact already exists",
      });
    }

    const user = await userModel.create({
      fullname,
      email,
      contact,
      password,
      role: isSeller === true ||
        (typeof isSeller === "string" && isSeller.toLowerCase() === "true")
        ? "seller"
        : "buyer",
    })

     return await sendTokenResponse(
      user,
      res,
      "User registered successfully"
    );
}