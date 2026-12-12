import mongooes from 'mongoose';
import { Var } from '../var.js';
export const connectDB = async ()=>{
    try {
        await mongooes.connect(Var.MONGO_URI);
        console.log('database is connected');
    } catch (error) {
        console.error('MongoDB Connection Failed:', error.message);
        process.exit(1);
    }
};