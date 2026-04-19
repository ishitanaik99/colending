const Partner = require('../models/Partner');

const getPartners = async (req, res, next) => {
  try {
    const { page, limit, status } = req.query;
    const result = await Partner.findAll({ page: parseInt(page) || 1, limit: parseInt(limit) || 20, status });
    res.json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

const getPartnerById = async (req, res, next) => {
  try {
    const partner = await Partner.findById(req.params.id);
    if (!partner) return res.status(404).json({ success: false, message: 'Partner not found' });
    res.json({ success: true, data: partner });
  } catch (error) {
    next(error);
  }
};

const createPartner = async (req, res, next) => {
  try {
    const partner = await Partner.create(req.body);
    res.status(201).json({ success: true, data: partner, message: 'Partner created successfully' });
  } catch (error) {
    next(error);
  }
};

const updatePartner = async (req, res, next) => {
  try {
    const partner = await Partner.update(req.params.id, req.body);
    if (!partner) return res.status(404).json({ success: false, message: 'Partner not found' });
    res.json({ success: true, data: partner, message: 'Partner updated successfully' });
  } catch (error) {
    next(error);
  }
};

const deletePartner = async (req, res, next) => {
  try {
    const partner = await Partner.delete(req.params.id);
    if (!partner) return res.status(404).json({ success: false, message: 'Partner not found' });
    res.json({ success: true, message: 'Partner deleted successfully' });
  } catch (error) {
    next(error);
  }
};

const getPartnerStats = async (req, res, next) => {
  try {
    const stats = await Partner.getStats();
    res.json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPartners,
  getPartnerById,
  createPartner,
  updatePartner,
  deletePartner,
  getPartnerStats,
};
