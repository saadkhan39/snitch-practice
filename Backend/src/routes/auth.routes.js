import express from "express"
import { register ,login ,getMe , googleAuthCallback} from "../controllers/auth.controller.js"
import { validateRegisterUser ,validateLoginUser } from "../validator/auth.validator.js"
import { authenticateUser } from "../middleware/auth.middleware.js"
import passport from "passport"
import { config } from "../config/config.js"



const router = express.Router()

router.post("/register", validateRegisterUser, register)

router  .post("/login",validateLoginUser,login)

router.get("/get-me", authenticateUser, getMe)

router.get('/google', passport.authenticate('google', {
    scope: ['profile', 'email'],
    session: false,
    callbackURL: config.GOOGLE_CALLBACK_URL,
}));

router.get('/google/callback',
  passport.authenticate('google', { 
    session: false,
    failureRedirect: config.NODE_ENV == "development" ? "http://localhost:5173/login" : "/login"
   }),
  googleAuthCallback
);

export default router   