import User from '../models/User.js';
import { body } from 'express-validator';
import { handleValidation } from '../middleware/validate.js';
import { signToken } from '../middleware/auth.js';

export const validateSignup = [
  body('username').isString().trim().notEmpty(),
  body('email').isEmail().normalizeEmail(),
  body('password').isString().isLength({ min: 6 }),
  handleValidation,
];

export const validateLogin = [
  body('username').optional().isString(),
  body('email').optional().isEmail().normalizeEmail(),
  body('password').isString().notEmpty(),
  handleValidation,
];

export async function signup(req, res) {
  try {
    const { username, email, password } = req.body;
    const exists = await User.findOne({ $or: [{ email }, { username }] });
    if (exists) return res.status(409).json({ status: false, message: 'User already exists' });
    const user = await User.create({ username, email, password });
    return res.status(201).json({ message: 'User created successfully.', user_id: user._id.toString() });
  } catch (err) {
    return res.status(500).json({ status: false, message: 'Server error', error: err.message });
  }
}

export async function login(req, res) {
  try {
    const { username, email, password } = req.body;
    if (!username && !email) {
      return res.status(400).json({ status: false, message: 'Provide username or email' });
    }
    const user = await User.findOne(username ? { username } : { email });
    if (!user) return res.status(401).json({ status: false, message: 'Invalid Username and password' });
    const ok = await user.comparePassword(password);
    if (!ok) return res.status(401).json({ status: false, message: 'Invalid Username and password' });

    
    const token = signToken({ sub: user._id.toString(), username: user.username });
    return res.status(200).json({ message: 'Login successful.', jwt_token: token });
  } catch (err) {
    return res.status(500).json({ status: false, message: 'Server error', error: err.message });
  }
}
