import express from 'express';
import { Var } from './var.js';
import { connectDB } from './config/database.js';
import routes from './routes/index.js';
import cookieParser from 'cookie-parser';
const app=express();

// middleware
app.use(express.json());
app.use(cookieParser());
// routes
app.use(`/api/${Var.VERSION}`, routes);
// start express server and connect database with application
const startServer=()=>{
    try {
        connectDB();
        app.listen(Var.PORT,()=>{
            console.log(`server is running on port ${3000}`);
        });
    } catch (error) {
        console.log('error in staring server:', error.message)
    }
};

startServer();
