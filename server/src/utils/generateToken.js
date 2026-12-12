import jwt from 'jsonwebtoken';
import { Var } from '../var.js';

const generateToken = (userId, role)=>{
    return jwt.sign(
        {
            userId,role
        },
        Var.JWT_SCERET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || '10d'
        }
    )
};
export default generateToken;