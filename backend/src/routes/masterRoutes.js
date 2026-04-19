const express = require('express');
const router = express.Router();
const {
  getMasters,
  getMasterById,
  getMastersByCategory,
  createMaster,
  updateMaster,
  deleteMaster,
} = require('../controllers/masterController');

router.get('/', getMasters);
router.get('/category/:category', getMastersByCategory);
router.get('/:id', getMasterById);
router.post('/', createMaster);
router.put('/:id', updateMaster);
router.delete('/:id', deleteMaster);

module.exports = router;
