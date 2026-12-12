import express from 'express';
import {createUser, getUsers, login} from '../controller/user.controller.js';
import { isAuthenticated, isAuthorized } from '../middleware/auth.middleware.js';
const app=express.Router();

app.get('/',isAuthenticated,isAuthorized('admin'), getUsers);
app.post('/', createUser);
app.post('/login', login)

export default app;