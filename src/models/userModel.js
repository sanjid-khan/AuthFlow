import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
       username:{
        type:String,
        required: [true, "Please provide a username"],
        unique:true,
        trim:true,
        minlength: [3, "Username must be at least 3 characters"],
        maxlength: [30, "Username cannot exceed 30 characters"],
       },
       email:{
        type:String,
        required: [true,"Please provide a email"],
        unique:true,
        lowercase: true,
        trim:true,
       },
       password:{
        type: String,
        required: [true, "Please provide a password"],
       },
       isVerified:{
        type:Boolean,
        default:false
       },
       isAdmin:{
        type:Boolean,
        default:false
       },
       forgotPasswordToken:String,
       forgotPasswordTokenExpiry:Date,
       verifyToken:String,
       verifyTokenExpiry:Date,
},
  {timestamps:true}
)



const User = mongoose.models.users || mongoose.model
("users",userSchema)

export default User;