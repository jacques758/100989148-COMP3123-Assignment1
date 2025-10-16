import { Router } from 'express';
import {
  listEmployees,
  createEmployee,
  getEmployee,
  updateEmployee,
  deleteEmployee,
  validateCreateEmployee,
  validateUpdateEmployee,
  validateGetEmployeeById,
  validateDeleteEmployee,
} from '../controllers/employeeController.js';


const router = Router();

router.get('/employees', /*requireAuth,*/ listEmployees);             // 200
router.post('/employees', validateCreateEmployee, /*requireAuth,*/ createEmployee); // 201
router.get('/employees/:eid', validateGetEmployeeById, /*requireAuth,*/ getEmployee); // 200
router.put('/employees/:eid', validateUpdateEmployee, /*requireAuth,*/ updateEmployee); // 200
router.delete('/employees', validateDeleteEmployee, /*requireAuth,*/ deleteEmployee);   // 204

export default router;