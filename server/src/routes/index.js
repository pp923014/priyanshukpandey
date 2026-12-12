import express from 'express';
import userRoute from './user.routes.js';
const router=express.Router();

router.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'API is running successfully'
    });
});
router.use('/users', userRoute)
export default router;