import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";
import { config } from "../config/config.js";


//authenticate user middleware
export const authenticateUser = async (req, res, next) => {
    const token = req.cookies?.token;

    if (!token) {
        return res.status(401).json({
            message: 'Unauthorized'
        });
    }   

    let decoded
    try {
        decoded = jwt.verify(token, config.JWT_SECRET)
    } catch {
        return res.status(401).json({ message: "Unauthorized" })
    }

    if (!decoded || typeof decoded !== "object" || !decoded.id) {
        return res.status(401).json({ message: "Unauthorized" })
    }

    const user = await userModel.findById(decoded.id)

    if (!user) {
        return res.status(401).json({ message: "Unauthorized" })
    }

    req.user = user
    next()
}

  