import dotenv from 'dotenv';
dotenv.config()
export const Var = {
    PORT: process.env.PORT,
    MONGO_URI: process.env.MONGO_URI,
    VERSION:process.env.VERSION,
};