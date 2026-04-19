const applicationService = require('../services/applicationService');

const getApplications = async (req, res, next) => {
  try {
    const { page, limit, status, stage, partner_id } = req.query;
    const result = await applicationService.getAll({ page, limit, status, stage, partner_id });
    res.json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

const getApplicationById = async (req, res, next) => {
  try {
    const application = await applicationService.getById(req.params.id);
    if (!application) return res.status(404).json({ success: false, message: 'Application not found' });
    res.json({ success: true, data: application });
  } catch (error) {
    next(error);
  }
};

const createApplication = async (req, res, next) => {
  try {
    const application = await applicationService.create(req.body);
    res.status(201).json({ success: true, data: application, message: 'Application created successfully' });
  } catch (error) {
    next(error);
  }
};

const updateApplication = async (req, res, next) => {
  try {
    const application = await applicationService.update(req.params.id, req.body);
    if (!application) return res.status(404).json({ success: false, message: 'Application not found' });
    res.json({ success: true, data: application, message: 'Application updated successfully' });
  } catch (error) {
    next(error);
  }
};

const deleteApplication = async (req, res, next) => {
  try {
    const application = await applicationService.remove(req.params.id);
    if (!application) return res.status(404).json({ success: false, message: 'Application not found' });
    res.json({ success: true, message: 'Application deleted successfully' });
  } catch (error) {
    next(error);
  }
};

const updateStage = async (req, res, next) => {
  try {
    const { stage } = req.body;
    const application = await applicationService.advanceStage(req.params.id, stage);
    res.json({ success: true, data: application, message: `Application moved to ${stage}` });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
  updateStage,
};
