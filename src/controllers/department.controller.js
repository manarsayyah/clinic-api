const Department = require('../models/Department');
const AppError   = require('../utils/AppError');

// POST /api/departments
exports.createDepartment = async (req, res, next) => {
  try {
    const department = await Department.create(req.body);
    res.status(201).json({ success: true, data: department });
  } catch (err) { next(err); }
};

// GET /api/departments?page=1&limit=10
exports.getAllDepartments = async (req, res, next) => {
  try {
    const page  = Math.max(1, parseInt(req.query.page)  || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 10);
    const skip  = (page - 1) * limit;

    const [departments, total] = await Promise.all([
      Department.find().skip(skip).limit(limit).sort({ createdAt: -1 }),
      Department.countDocuments(),
    ]);

    res.json({
      success: true,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: departments,
    });
  } catch (err) { next(err); }
};

// GET /api/departments/:id
exports.getDepartmentById = async (req, res, next) => {
  try {
    const department = await Department.findById(req.params.id);
    if (!department) return next(new AppError('Department not found', 404));
    res.json({ success: true, data: department });
  } catch (err) { next(err); }
};

// PUT /api/departments/:id
exports.updateDepartment = async (req, res, next) => {
  try {
    const department = await Department.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    });
    if (!department) return next(new AppError('Department not found', 404));
    res.json({ success: true, data: department });
  } catch (err) { next(err); }
};

// DELETE /api/departments/:id
exports.deleteDepartment = async (req, res, next) => {
  try {
    const department = await Department.findByIdAndDelete(req.params.id);
    if (!department) return next(new AppError('Department not found', 404));
    res.json({ success: true, message: 'Department deleted successfully' });
  } catch (err) { next(err); }
};
