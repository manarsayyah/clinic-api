const Appointment = require('../models/Appointment');
const AppError    = require('../utils/AppError');

exports.createAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.create(req.body);
    res.status(201).json({ success: true, data: appointment });
  } catch (err) { next(err); }
};

exports.getAllAppointments = async (req, res, next) => {
  try {
    const page  = Math.max(1, parseInt(req.query.page)  || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 10);
    const skip  = (page - 1) * limit;

    const filter = {};
    if (req.query.status)     filter.status     = req.query.status;
    if (req.query.doctor_id)  filter.doctor_id  = req.query.doctor_id;
    if (req.query.patient_id) filter.patient_id = req.query.patient_id;

    const [appointments, total] = await Promise.all([
      Appointment.find(filter)
        .populate('patient_id', 'full_name phone')
        .populate('doctor_id',  'full_name specialization')
        .skip(skip).limit(limit).sort({ appointment_date: -1 }),
      Appointment.countDocuments(filter),
    ]);

    res.json({ success: true, total, page, pages: Math.ceil(total / limit), data: appointments });
  } catch (err) { next(err); }
};

exports.getAppointmentById = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('patient_id', 'full_name phone')
      .populate('doctor_id',  'full_name specialization');
    if (!appointment) return next(new AppError('Appointment not found', 404));
    res.json({ success: true, data: appointment });
  } catch (err) { next(err); }
};

exports.updateAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!appointment) return next(new AppError('Appointment not found', 404));
    res.json({ success: true, data: appointment });
  } catch (err) { next(err); }
};

exports.deleteAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) return next(new AppError('Appointment not found', 404));
    res.json({ success: true, message: 'Appointment deleted successfully' });
  } catch (err) { next(err); }
};
