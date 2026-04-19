const Application = require('../models/Application');
const WorkflowStage = require('../models/WorkflowStage');
const AuditLog = require('../models/AuditLog');

const VALID_STAGES = ['intake', 'bre', 'offer', 'sanction', 'disbursement', 'completed'];

const getAll = async (filters) => {
  return Application.findAll({
    page: parseInt(filters.page) || 1,
    limit: parseInt(filters.limit) || 20,
    status: filters.status,
    stage: filters.stage,
    partner_id: filters.partner_id,
  });
};

const getById = async (id) => {
  return Application.findById(id);
};

const create = async (data) => {
  const application = await Application.create(data);

  // Create initial workflow stage
  await WorkflowStage.create({
    application_id: application.id,
    stage_name: 'intake',
    status: 'in_progress',
    started_at: new Date(),
  });

  // Audit log
  await AuditLog.create({
    entity_type: 'application',
    entity_id: application.id,
    action: 'CREATE',
    new_values: application,
  });

  return application;
};

const update = async (id, data) => {
  const existing = await Application.findById(id);
  if (!existing) return null;

  const updated = await Application.update(id, data);

  await AuditLog.create({
    entity_type: 'application',
    entity_id: id,
    action: 'UPDATE',
    old_values: existing,
    new_values: updated,
  });

  return updated;
};

const remove = async (id) => {
  return Application.delete(id);
};

const advanceStage = async (id, newStage) => {
  if (!VALID_STAGES.includes(newStage)) {
    const err = new Error(`Invalid stage: ${newStage}`);
    err.statusCode = 400;
    throw err;
  }

  const application = await Application.findById(id);
  if (!application) {
    const err = new Error('Application not found');
    err.statusCode = 404;
    throw err;
  }

  // Complete current stage
  const stages = await WorkflowStage.findByApplicationId(id);
  const currentStage = stages.find((s) => s.stage_name === application.current_stage && s.status === 'in_progress');
  if (currentStage) {
    await WorkflowStage.update(currentStage.id, {
      status: 'completed',
      completed_at: new Date(),
    });
  }

  // Create new stage entry
  await WorkflowStage.create({
    application_id: id,
    stage_name: newStage,
    status: 'in_progress',
    started_at: new Date(),
  });

  // Update application
  const updated = await Application.update(id, { current_stage: newStage });

  await AuditLog.create({
    entity_type: 'application',
    entity_id: id,
    action: 'STAGE_CHANGE',
    old_values: { stage: application.current_stage },
    new_values: { stage: newStage },
  });

  return updated;
};

module.exports = { getAll, getById, create, update, remove, advanceStage };
