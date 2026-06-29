const router = require('express').Router();
const ctrl   = require('../controllers/patient.controller');

router.route('/').post(ctrl.createPatient).get(ctrl.getAllPatients);
router.route('/:id').get(ctrl.getPatientById).put(ctrl.updatePatient).delete(ctrl.deletePatient);

module.exports = router;