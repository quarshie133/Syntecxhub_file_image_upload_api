# 📁 File Upload API

A complete backend API for handling file/image uploads using **Node.js, Express, Multer, and MongoDB**. This project demonstrates how to upload, validate, store, retrieve, and delete files while saving metadata in a database.

---

## 🚀 Features

* Upload images using `multipart/form-data`
* Validate file type (images only)
* Limit file size (2MB max)
* Store file metadata in MongoDB
* Serve uploaded files via public URLs
* Fetch all uploaded files or a single file
* Delete files (both from disk and database)

---

## 🏗️ Project Structure

```
file-upload-api/
├── config/
│   └── db.js
├── controllers/
│   └── uploadController.js
├── middleware/
│   └── upload.js
├── models/
│   └── File.js
├── routes/
│   └── uploadRoutes.js
├── uploads/
├── .env
├── .gitignore
├── package.json
└── server.js
```

---

## ⚙️ Setup & Installation

### 1. Initialize Project

```bash
mkdir file-upload-api && cd file-upload-api
npm init -y
npm install express mongoose dotenv multer
npm install --save-dev nodemon
```

### 2. Add Script to `package.json`

```json
"scripts": {
  "dev": "nodemon server.js"
}
```

---

## 🔐 Environment Variables

Create a `.env` file in the root:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/fileuploadapi
BASE_URL=http://localhost:5000
```

---

## 🗄️ Database

Make sure MongoDB is running locally, then connect using:

```bash
npm run dev
```

---

## 📂 Uploads Folder

Create the uploads directory:

```bash
mkdir uploads
touch uploads/.gitkeep
```

Add to `.gitignore`:

```
node_modules/
.env
uploads/*
!uploads/.gitkeep
```

---

## 📡 API Endpoints

### 🔼 Upload File

**POST** `/api/upload`

* Body: `form-data`
* Key: `file` (type: File)

**Response:**

```json
{
  "success": true,
  "message": "File uploaded successfully",
  "data": {
    "originalName": "image.jpg",
    "fileName": "1716900000000.jpg",
    "filePath": "uploads/1716900000000.jpg",
    "fileUrl": "http://localhost:5000/uploads/1716900000000.jpg",
    "fileType": "image/jpeg",
    "fileSize": 204800
  }
}
```

---

### 📥 Get All Files

**GET** `/api/upload`

---

### 📄 Get Single File

**GET** `/api/upload/:id`

---

### 🗑️ Delete File

**DELETE** `/api/upload/:id`

* Deletes both:

  * File from disk (`uploads/`)
  * Metadata from MongoDB

---

## 🧠 Key Concepts Learned

### 1. Multer Middleware

Handles file uploads before controller logic runs.

### 2. File Storage Strategy

Files are stored on disk, while metadata is stored in MongoDB.

### 3. Validation

* File type restriction (images only)
* File size limit (2MB)

### 4. Static File Serving

```js
app.use('/uploads', express.static('uploads'));
```

Allows access via:

```
http://localhost:5000/uploads/filename.jpg
```

### 5. File System Handling

Using Node's `fs` module to delete files from disk.

---

## 🧪 Testing (Postman)

* Method: **POST**
* URL: `http://localhost:5000/api/upload`
* Body → **form-data**

  * Key: `file` (type: File)
  * Select an image

---

## ⚠️ Common Issues

* Using JSON instead of `form-data`
* Wrong field name (must be `file`)
* Missing `uploads/` folder
* MongoDB not running

---

## 🔥 Possible Improvements

* Upload to cloud storage (AWS S3, Cloudinary)
* Add authentication (user profile images)
* Image resizing/compression (Sharp)
* Multiple file uploads
* File categorization (documents, avatars, etc.)

---

## ✅ Run the Project

```bash
npm run dev
```

Server will start at:

```
http://localhost:5000
```

---

## 📌 Summary

This project teaches a core backend skill:

> Handling file uploads securely and efficiently in a real-world API.

You now understand how files move from:
**Client → Server → Storage → Database → Public URL**

---
