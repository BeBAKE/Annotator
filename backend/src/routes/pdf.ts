import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { authenticateToken } from '../middleware/auth';
import { 
  uploadPDF, 
  getUserPDFs, 
  getPDF, 
  updatePDF, 
  deletePDF 
} from '../controllers/pdfController';

const router = Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadsDir = path.join(__dirname, '../../uploads');
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `pdf-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Only PDF files are allowed'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024
  }
});

router.use(authenticateToken);

router.post('/upload', upload.single('pdf'), uploadPDF);
router.get('/list', getUserPDFs);
router.get('/:uuid', getPDF);
router.put('/:uuid', updatePDF);
router.delete('/:uuid', deletePDF);

export default router;
