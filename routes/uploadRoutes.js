const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const {
  uploadFile,
  getAllFiles,
  getFileById,
  deleteFile,
} = require('../controllers/uploadController');

// upload.single('file') means accept ONE file from a field named "file"
router.post('/', upload.single('file'), uploadFile);
router.get('/', getAllFiles);
router.get('/:id', getFileById);
router.delete('/:id', deleteFile);

module.exports = router;