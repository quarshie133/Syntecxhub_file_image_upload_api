const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema(
  {
    originalName: {
      type: String,
      required: true,       // original filename e.g. "my-photo.jpg"
    },
    fileName: {
      type: String,
      required: true,       // renamed file multer saves e.g. "1716900000000.jpg"
    },
    filePath: {
      type: String,
      required: true,       // where it lives on disk e.g. "uploads/1716900000000.jpg"
    },
    fileUrl: {
      type: String,
      required: true,       // public URL e.g. "http://localhost:5000/uploads/1716900000000.jpg"
    },
    fileType: {
      type: String,
      required: true,       // mimetype e.g. "image/jpeg"
    },
    fileSize: {
      type: Number,
      required: true,       // size in bytes
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('File', fileSchema);