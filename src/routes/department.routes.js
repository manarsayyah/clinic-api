const router = require('express').Router();
const ctrl   = require('../controllers/department.controller');

router.route('/').post(ctrl.createDepartment).get(ctrl.getAllDepartments);
router.route('/:id').get(ctrl.getDepartmentById).put(ctrl.updateDepartment).delete(ctrl.deleteDepartment);

module.exports = router;