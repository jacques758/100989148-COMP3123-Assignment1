import { Router } from 'express';
import { signup, login, validateSignup, validateLogin } from '../controllers/userController.js';

const router = Router();
router.post('/signup', validateSignup, signup); 
router.post('/login', validateLogin, login);    
export default router;