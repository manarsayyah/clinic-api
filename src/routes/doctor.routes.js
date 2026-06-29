const router = require('express').Router();
const ctrl   = require('../controllers/doctor.controller');

router.route('/').post(ctrl.createDoctor).get(ctrl.getAllDoctors);
router.route('/:id').get(ctrl.getDoctorById).put(ctrl.updateDoctor).delete(ctrl.deleteDoctor);

module.exports = router;