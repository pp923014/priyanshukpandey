import express from 'express';
import { Var } from './var.js';
const app=express();
app.get('/',(req,res)=>{
    res.send("Hello world");
});
app.listen(Var.PORT,()=>{
    console.log(`server is running on port ${3000}`);
});