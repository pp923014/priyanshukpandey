import jwt from 'jsonwebtoken';
import { Var } from '../var.js';

export const isAuthenticated = async (req, res, next) =>{
    try {
        const token = req.cookies?.token;
        
        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required'
            });
        } 
        const decoded = jwt.verify(token, Var.JWT_SCERET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token'
        });
    }
};

export const isAuthorized = (...allowedRoles) => {
    return (req, res, next) => {

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required'
            });
        }

        console.log('Logged in user role:', req.user.role);

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: 'You do not have permission'
            });
        }

        next();
    };
};