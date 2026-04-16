const File = require('../models/File');

// ============================================
// UPLOAD FILE — POST /api/upload
// ============================================
const uploadFile = async (req, res) => {
  try {
    // If no file was sent at all
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    // Build the public URL for the file
    // e.g. http://localhost:5000/uploads/1716900000000.jpg
    const fileUrl = `${process.env.BASE_URL}/uploads/${req.file.filename}`;

    // Save file metadata to MongoDB
    const file = await File.create({
      originalName: req.file.originalname,
      fileName:     req.file.filename,
      filePath:     req.file.path,
      fileUrl,
      fileType:     req.file.mimetype,
      fileSize:     req.file.size,
    });

    res.status(201).json({
      success: true,
      message: 'File uploaded successfully',
      data: file,
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ============================================
// GET ALL FILES — GET /api/upload
// ============================================
const getAllFiles = async (req, res) => {
  try {
    const files = await File.find().sort({ createdAt: -1 }); // newest first
    res.status(200).json({ success: true, count: files.length, data: files });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ============================================
// GET ONE FILE — GET /api/upload/:id
// ============================================
const getFileById = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);

    if (!file) {
      return res.status(404).json({ success: false, message: 'File not found' });
    }

    res.status(200).json({ success: true, data: file });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid file ID format' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// ============================================
// DELETE FILE — DELETE /api/upload/:id
// ============================================
const deleteFile = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);

    if (!file) {
      return res.status(404).json({ success: false, message: 'File not found' });
    }

    // Delete the actual file from disk
    const fs = require('fs');
    if (fs.existsSync(file.filePath)) {
      fs.unlinkSync(file.filePath);   // removes file from uploads/ folder
    }

    // Delete the metadata from MongoDB
    await File.findByIdAndDelete(req.params.id);

    res.status(200).json({ success: true, message: 'File deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { uploadFile, getAllFiles, getFileById, deleteFile };