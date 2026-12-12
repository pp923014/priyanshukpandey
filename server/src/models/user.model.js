import mongoose from "mongoose";
import bcrypt from 'bcrypt';
const userSchema = mongoose.Schema(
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
// Hash password before saving
userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;

    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
});

// Compare password during login
userSchema.methods.comparePassword = async function (password) {
    return bcrypt.compare(password, this.password);
};

const User=mongoose.model('User', userSchema);
export default User;