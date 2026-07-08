const express = require('express');
const router = express.Router();
const employeeController=require('../controller/employeeController');

//CRUD
router.post('/', employeeController.createEmployee);
router.get("/", employeeController.getAllEmployees);
router.get('/:id', employeeController.getEmployeeById);
router.put('/:id', employeeController.updateEmployee);
router.delete('/:id', employeeController.deleteEmployee);

//actions
router.get('/actions/action_hi', employeeController.actionHi);
router.get('/actions/action_hello', employeeController.actionHellow);
router.get('/actions/action_login', employeeController.actionLogin);
router.get('/actions/action_logout', employeeController.actionLogout);


module.exports = router;