import mongoose from "mongoose";
import bcrypt from "bcryptjs"

const userSchema = new mongoose.Schema({
    fullname:{
        type:String,
        required:true,
        trim:true,
    },
    email:{
         type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
    },
    password:{
         type: String,
        required: function () {
            return !this.googleId;
        }
    },
    contact:{
        type:String,
        unique:true,
        sparse:true,
        trim:true,
    },
    role:{
        enum:["buyer","seller"],
        default:"buyer",
        type:String
    },
    googleId:{
        type:String,
    }
})

userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    const hash = await bcrypt.hash(this.password, 10);
    this.password = hash;
})


userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
}

const userModel = mongoose.model("users",userSchema)

export default userModel