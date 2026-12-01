import express from "express"
import { register ,login } from "../controllers/auth.controller.js"
import { validateRegisterUser ,validateLoginUser } from "../validator/auth.validator.js"


const route = express.Router()

route.post("/register", validateRegisterUser, register)

route.post("/login",validateLoginUser,login)


export default route