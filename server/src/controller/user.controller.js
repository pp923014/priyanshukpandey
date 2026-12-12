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

export const getUser = async (req,res)=>{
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