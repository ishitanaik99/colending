const masterService = require('../services/masterService');

const getMasters = async (req, res, next) => {
  try {
    const { page, limit, category, is_active } = req.query;
    const result = await masterService.getAll({ page, limit, category, is_active });
    res.json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

const getMasterById = async (req, res, next) => {
  try {
    const master = await masterService.getById(req.params.id);
    if (!master) return res.status(404).json({ success: false, message: 'Master config not found' });
    res.json({ success: true, data: master });
  } catch (error) {
    next(error);
  }
};

const getMastersByCategory = async (req, res, next) => {
  try {
    const masters = await masterService.getByCategory(req.params.category);
    res.json({ success: true, data: masters });
  } catch (error) {
    next(error);
  }
};

const createMaster = async (req, res, next) => {
  try {
    const master = await masterService.create(req.body);
    res.status(201).json({ success: true, data: master, message: 'Master config created successfully' });
  } catch (error) {
    next(error);
  }
};

const updateMaster = async (req, res, next) => {
  try {
    const master = await masterService.update(req.params.id, req.body);
    if (!master) return res.status(404).json({ success: false, message: 'Master config not found' });
    res.json({ success: true, data: master, message: 'Master config updated successfully' });
  } catch (error) {
    next(error);
  }
};

const deleteMaster = async (req, res, next) => {
  try {
    const master = await masterService.remove(req.params.id);
    if (!master) return res.status(404).json({ success: false, message: 'Master config not found' });
    res.json({ success: true, message: 'Master config deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMasters,
  getMasterById,
  getMastersByCategory,
  createMaster,
  updateMaster,
  deleteMaster,
};
