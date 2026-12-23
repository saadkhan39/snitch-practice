import { config } from "../config/config.js";
import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken"

async function sendTokenResponse(user, res, message) {

    const token = jwt.sign({
        id: user._id,
    }, config.JWT_SECRET, {
        expiresIn: "7d"
    })

    res.cookie("token", token)

    res.status(200).json({
        message,
        success: true,
        user: {
            id: user._id,
            email: user.email,
            contact: user.contact,
            fullname: user.fullname,
            role: user.role
        }
    })

}

export async function register(req,res){
    const {fullname,email,contact,password,isSeller} = req.body

    const existingUser = await userModel.findOne({
        $or:[
            {contact},
            {email}
        ]
    })

    if(existingUser){
        return res.status(409).json({
        success: false,
        message: "User with this email or contact already exists",
      });
    }

    try {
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
        )
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "User with this email or contact already exists",
            })
        }

        throw error
    }
}

export async function login(req,res){
    const {email,password} = req.body

    const user = await userModel.findOne({email}).select("+password")

    if(!user){
        return res.status(400).json({
            success:false,
            message:"Invalid email or password"
        })
    }

    const isPasswordMatched = await user.comparePassword(password)

    if(!isPasswordMatched){
        return res.status(400).json({
            success:false,
            message:"Invalid email or password"
        })
    }   

    return await sendTokenResponse(
        user,
        res,
        "User logged in successfully"
    );
}

export async function getMe(req,res){

    const user = req.user

    if(!user){
        return res.status(404).json({
            success:false,
            message:"User not found"
        })
    }

    return res.status(200).json({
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

export const googleAuthCallback = async (req, res) => {
const {id ,displayName , emails , photos} = req.user
 
  const email = emails[0].value
  const profilePic = photos[0].value

  let user = await userModel.findOne({
    email
  })

  if(!user){
    user = await userModel.create({
      email,
      googleId:id,
      fullname:displayName
    })
  }

  const token = jwt.sign({
        id: user._id,
    }, config.JWT_SECRET, {
        expiresIn: "7d"
    })

    res.cookie("token", token)

  res.redirect("http://localhost:5173")
};