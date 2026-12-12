import express from 'express';
import {getUser} from '../controller/user.controller.js';
const app=express.Router();

app.get('/',getUser);

export default app;