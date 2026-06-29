const router = require('express').Router();
const ctrl   = require('../controllers/medicalRecord.controller');

router.route('/').post(ctrl.createMedicalRecord).get(ctrl.getAllMedicalRecords);
router.route('/:id').get(ctrl.getMedicalRecordById).put(ctrl.updateMedicalRecord).delete(ctrl.deleteMedicalRecord);

module.exports = router;