const multer = require('multer');
const path = require('path');

// --- STEP A: Configure where and how to save files ---
const storage = multer.diskStorage({

  destination: function (req, file, cb) {
    cb(null, 'uploads/');        // save files to the uploads/ folder
  },

  filename: function (req, file, cb) {
    // rename file to timestamp + original extension
    // e.g. "1716900000000.jpg" — avoids name clashes
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

// --- STEP B: Validate file type (only allow images) ---
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;

  // check the file extension
  const extValid = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  );

  // check the mimetype
  const mimeValid = allowedTypes.test(file.mimetype);

  if (extValid && mimeValid) {
    cb(null, true);             // accept the file
  } else {
    cb(new Error('Only image files are allowed (jpeg, jpg, png, gif, webp)'));
  }
};

// --- STEP C: Combine storage + filter + size limit ---
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024,  // 2MB max (2 * 1024 bytes * 1024 bytes)
  },
});

module.exports = upload;