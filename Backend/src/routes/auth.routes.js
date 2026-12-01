import express from "express"
import { register ,login ,getMe} from "../controllers/auth.controller.js"
import { validateRegisterUser ,validateLoginUser } from "../validator/auth.validator.js"
import { authenticateUser } from "../middleware/auth.middleware.js"


const route = express.Router()

route.post("/register", validateRegisterUser, register)

route.post("/login",validateLoginUser,login)

route.get("/get-me", authenticateUser, getMe)

export default route