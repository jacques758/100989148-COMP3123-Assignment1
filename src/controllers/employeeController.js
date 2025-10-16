import Employee from '../models/Employee.js';
import { body, param, query } from 'express-validator';
import { handleValidation } from '../middleware/validate.js';

export const validateCreateEmployee = [
  body('first_name').isString().trim().notEmpty(),
  body('last_name').isString().trim().notEmpty(),
  body('email').isEmail().normalizeEmail(),
  body('position').isString().trim().notEmpty(),
  body('salary').isNumeric(),
  body('date_of_joining').isISO8601().toDate(),
  body('department').isString().trim().notEmpty(),
  handleValidation,
];

export const validateUpdateEmployee = [
  param('eid').isString().isLength({ min: 1 }),
  body('email').optional().isEmail().normalizeEmail(),
  body('salary').optional().isNumeric(),
  body('date_of_joining').optional().isISO8601().toDate(),
  handleValidation,
];

export const validateGetEmployeeById = [
  param('eid').isString().isLength({ min: 1 }),
  handleValidation,
];

export const validateDeleteEmployee = [
  query('eid').isString().isLength({ min: 1 }),
  handleValidation,
];

export async function listEmployees(_req, res) {
  try {
    const list = await Employee.find().lean();
    const shaped = list.map((e) => ({
      employee_id: e._id.toString(),
      first_name: e.first_name,
      last_name: e.last_name,
      email: e.email,
      position: e.position,
      salary: e.salary,
      date_of_joining: e.date_of_joining,
      department: e.department,
    }));
    return res.status(200).json(shaped);
  } catch (err) {
    return res.status(500).json({ status: false, message: 'Server error', error: err.message });
  }
}

export async function createEmployee(req, res) {
  try {
    const emp = await Employee.create(req.body);
    return res.status(201).json({ message: 'Employee created successfully.', employee_id: emp._id.toString() });
  } catch (err) {
    return res.status(500).json({ status: false, message: 'Server error', error: err.message });
  }
}

export async function getEmployee(req, res) {
  try {
    const { eid } = req.params;
    const emp = await Employee.findById(eid).lean();
    if (!emp) return res.status(404).json({ status: false, message: 'Employee not found' });
    const shaped = {
      employee_id: emp._id.toString(),
      first_name: emp.first_name,
      last_name: emp.last_name,
      email: emp.email,
      position: emp.position,
      salary: emp.salary,
      date_of_joining: emp.date_of_joining,
      department: emp.department,
    };
    return res.status(200).json(shaped);
  } catch (err) {
    return res.status(500).json({ status: false, message: 'Server error', error: err.message });
  }
}

export async function updateEmployee(req, res) {
  try {
    const { eid } = req.params;
    const updated = await Employee.findByIdAndUpdate(
      eid,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ status: false, message: 'Employee not found' });
    return res.status(200).json({ message: 'Employee details updated successfully.' });
  } catch (err) {
    return res.status(500).json({ status: false, message: 'Server error', error: err.message });
  }
}

export async function deleteEmployee(req, res) {
  try {
    const { eid } = req.query;
    const deleted = await Employee.findByIdAndDelete(eid);
    if (!deleted) return res.status(404).json({ status: false, message: 'Employee not found' });
    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ status: false, message: 'Server error', error: err.message });
  }
}