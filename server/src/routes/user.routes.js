import express from 'express';
import {createUser, getUser} from '../controller/user.controller.js';
const app=express.Router();

app.get('/',getUser);
app.post('/', createUser);

export default app;