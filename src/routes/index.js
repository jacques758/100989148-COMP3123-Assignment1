import { Router } from 'express';
import userRoutes from './userRoutes.js';
import employeeRoutes from './employeeRoutes.js';

const router = Router();

router.use('/user', userRoutes);
router.use('/emp', employeeRoutes);

export default router;