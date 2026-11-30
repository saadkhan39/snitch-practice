import express from "express"
import { register } from "../controllers/auth.controller.js"
import { validateRegisterUser } from "../validator/auth.validator.js"


const routes = express.Router()

routes.post("/register", validateRegisterUser, register)

export default routes