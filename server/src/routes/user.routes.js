import express from 'express';
import {createUser, getUser} from '../controller/user.controller.js';
import { isAuthenticated, isAuthorized } from '../middleware/auth.middleware.js';
const app=express.Router();

app.get('/',isAuthenticated,isAuthorized('Admin'), getUser);
app.post('/', createUser);

export default app;