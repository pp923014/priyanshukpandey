import mongoose from "mongoose";

const userScema = mongoose.Schema(
    {
        name:{
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            minlength: 2,
            maxlength: 50
        },
        email:{
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            trim: true
        },
        password:{
            type: String,
            required: [true, 'Password is required'],
            minlength: 8,
            select: false
        },
        role:{
            type: String,
            enum: ['admin', 'user'],
            default: 'user'
        },
        image:{
            type: String,
            default: null
        },
        isActive:{
            type: Boolean,
            default: true
        },
    },
    {
        timestamps:true
    }
);
const User=mongoose.Model('User', userScema);
export default User;