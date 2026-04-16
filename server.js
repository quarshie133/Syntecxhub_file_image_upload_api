const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

app.use(express.json());

// Serve the uploads folder as static files
// This is what makes http://localhost:5000/uploads/filename.jpg work
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/upload', require('./routes/uploadRoutes'));

// Handle multer errors globally
app.use((err, req, res, next) => {
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ success: false, message: 'File too large. Max size is 2MB' });
  }
  res.status(400).json({ success: false, message: err.message });
});

app.get('/', (req, res) => res.send('File Upload API is running...'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));