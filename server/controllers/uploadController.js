import multer from 'multer';
import path from 'path';

// Multer Storage Engine configuration
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename(req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${Date.now()}${ext}`);
  },
});

// File filter for image types and 3D formats (.gltf, .glb)
function checkFileType(file, cb) {
  const filetypes = /jpg|jpeg|png|webp|gltf|glb/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype) || file.originalname.endsWith('.glb') || file.originalname.endsWith('.gltf');

  if (extname || mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Invalid file type! Only images (JPG, PNG, WebP) and 3D models (GLTF, GLB) are allowed.'));
  }
}

export const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB max file size
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb);
  },
});

// @desc    Upload product image or 3D model
// @route   POST /api/uploads
// @access  Private/Admin
export const uploadFile = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  const filePath = `/${req.file.path.replace(/\\/g, '/')}`;
  res.status(200).json({
    message: 'File uploaded successfully',
    url: filePath,
    filename: req.file.filename,
    mimetype: req.file.mimetype,
    size: req.file.size,
  });
};
