const MasterConfig = require('../models/MasterConfig');

const getAll = async (filters) => {
  return MasterConfig.findAll({
    page: parseInt(filters.page) || 1,
    limit: parseInt(filters.limit) || 50,
    category: filters.category,
    is_active: filters.is_active !== undefined ? filters.is_active === 'true' : undefined,
  });
};

const getById = async (id) => {
  return MasterConfig.findById(id);
};

const getByCategory = async (category) => {
  return MasterConfig.getByCategory(category);
};

const create = async (data) => {
  // Check for duplicate key
  const existing = await MasterConfig.findByKey(data.config_key);
  if (existing) {
    const err = new Error('A master config with this key already exists');
    err.statusCode = 409;
    throw err;
  }
  return MasterConfig.create(data);
};

const update = async (id, data) => {
  const existing = await MasterConfig.findById(id);
  if (!existing) return null;
  return MasterConfig.update(id, data);
};

const remove = async (id) => {
  return MasterConfig.delete(id);
};

module.exports = { getAll, getById, getByCategory, create, update, remove };
