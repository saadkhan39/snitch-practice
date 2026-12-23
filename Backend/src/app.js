import express from "express"
import authRouter from "./routes/auth.routes.js"
import productRouter from "./routes/product.routes.js"
import morgan from "morgan"
import cookieParser from "cookie-parser"
import passport from "passport"
import { Strategy as GoogleStrategy }  from 'passport-google-oauth20';
import { config } from "./config/config.js"



const app = express()

app.use(passport.initialize())   
passport.use(new GoogleStrategy({
  clientID: config.GOOGLE_CLIENT_ID,
  clientSecret: config.GOOGLE_CLIENT_SECRET,
  callbackURL: config.GOOGLE_CALLBACK_URL,
}, (accessToken, refreshToken, profile, done) => {
  return done(null, profile);
}));


app.use(express.json())
app.use(morgan("dev"))
app.use(cookieParser())

app.get("/",(req,res)=>{
   res.send("welcome to the app")
})



app.use("/api/auth",authRouter)
app.use("/api/products",productRouter)

export default app 