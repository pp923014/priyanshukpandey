import dotenv from 'dotenv';
dotenv.config()
export const Var = {
    PORT: process.env.PORT,
    MONGO_URI: process.env.MONGO_URI,
    VERSION:process.env.VERSION,
    JWT_SCERET: process.env.JWT_SCERET,
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
    NODE_ENV: process.env.NODE_ENV,
};