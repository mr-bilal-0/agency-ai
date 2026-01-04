import multer from 'multer';
import path from 'path';

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedImageTypes = /jpeg|jpg|png|gif|webp/;
  const allowedFileTypes = /zip|rar|apk|pdf|doc|docx|xls|xlsx|psd|ai|eps/;
  
  const extname = path.extname(file.originalname).toLowerCase();
  const mimetype = file.mimetype;
  
  if (file.fieldname === 'thumbnail') {
    const isValidImage = allowedImageTypes.test(extname) && mimetype.startsWith('image/');
    if (isValidImage) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files (JPEG, PNG, GIF, WEBP) are allowed for thumbnails'));
    }
  } else if (file.fieldname === 'file') {
    const isValidFile = allowedFileTypes.test(extname);
    if (isValidFile) {
      return cb(null, true);
    } else {
      cb(new Error('Invalid file type. Allowed: ZIP, RAR, APK, PDF, DOC, DOCX, XLS, XLSX, PSD, AI, EPS'));
    }
  } else {
    cb(new Error('Unknown field name'));
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 100 * 1024 * 1024, // 100MB limit
  },
});

export default upload;
