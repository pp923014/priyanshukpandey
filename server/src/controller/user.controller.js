import User from "../models/user.model.js";
import generateToken from "../utils/generateToken.js";
import setTokenCookie from "../utils/setTokenCookie.js";

export const createUser = async (req,res)=>{
    try {
        const {name, email, password} = req.body;
        // find user
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(409).json({
                message: `user already exist with this email id: ${email}`
            });
        }
        const user = await User.create({
            name,
            email,
            password
        });
        const token = generateToken(user._id, user.role);
        setTokenCookie(res, token);
        res.status(201).json({message:"user created", token});
    } catch (error) {
        
    }
}

export const getUsers = async (req,res)=>{
    try {
        const users = await User.find()
            .select ('name email role image isActive')
            .sort({createdAt: -1})
            .lean();
        return res.status(200).json({message:"users", data: users});
    } catch (error) {
        console.log('error in getting user: ', error.message);
    }
};

export const login = async (req,res)=>{
    try {
        const {email, password} = req.body;
        const user = await User.findOne({email})
            .select('+password');

        if(!user){
            return res.status(404).json({
                message: `user does not exist`
            });
        }
        // Compare password
        const isPasswordValid = await user.comparePassword(password);

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }
        const token = generateToken(user._id, user.role);
        setTokenCookie(res, token);
        res.status(200).json({message:"login successful", token});
    } catch (error) {
        console.log('error in login: ', error.message);
    }
};