const MedicalRecord = require('../models/MedicalRecord');
const AppError      = require('../utils/AppError');

exports.createMedicalRecord = async (req, res, next) => {
  try {
    const record = await MedicalRecord.create(req.body);
    res.status(201).json({ success: true, data: record });
  } catch (err) { next(err); }
};

exports.getAllMedicalRecords = async (req, res, next) => {
  try {
    const page  = Math.max(1, parseInt(req.query.page)  || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 10);
    const skip  = (page - 1) * limit;

    const filter = {};
    if (req.query.appointment_id) filter.appointment_id = req.query.appointment_id;

    const [records, total] = await Promise.all([
      MedicalRecord.find(filter)
        .populate({
          path: 'appointment_id',
          populate: [
            { path: 'patient_id', select: 'full_name' },
            { path: 'doctor_id',  select: 'full_name' },
          ],
        })
        .skip(skip).limit(limit).sort({ record_date: -1 }),
      MedicalRecord.countDocuments(filter),
    ]);

    res.json({ success: true, total, page, pages: Math.ceil(total / limit), data: records });
  } catch (err) { next(err); }
};

exports.getMedicalRecordById = async (req, res, next) => {
  try {
    const record = await MedicalRecord.findById(req.params.id).populate({
      path: 'appointment_id',
      populate: [
        { path: 'patient_id', select: 'full_name phone' },
        { path: 'doctor_id',  select: 'full_name specialization' },
      ],
    });
    if (!record) return next(new AppError('Medical record not found', 404));
    res.json({ success: true, data: record });
  } catch (err) { next(err); }
};

exports.updateMedicalRecord = async (req, res, next) => {
  try {
    const record = await MedicalRecord.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!record) return next(new AppError('Medical record not found', 404));
    res.json({ success: true, data: record });
  } catch (err) { next(err); }
};

exports.deleteMedicalRecord = async (req, res, next) => {
  try {
    const record = await MedicalRecord.findByIdAndDelete(req.params.id);
    if (!record) return next(new AppError('Medical record not found', 404));
    res.json({ success: true, message: 'Medical record deleted successfully' });
  } catch (err) { next(err); }
};
