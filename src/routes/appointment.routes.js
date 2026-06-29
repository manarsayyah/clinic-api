const router = require('express').Router();
const ctrl   = require('../controllers/appointment.controller');

router.route('/').post(ctrl.createAppointment).get(ctrl.getAllAppointments);
router.route('/:id').get(ctrl.getAppointmentById).put(ctrl.updateAppointment).delete(ctrl.deleteAppointment);

module.exports = router;