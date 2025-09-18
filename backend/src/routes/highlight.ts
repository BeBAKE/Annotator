import { Router } from 'express';
import { authenticateToken } from '../middleware/auth';
import { 
  createHighlight, 
  getHighlights, 
  getHighlight, 
  updateHighlight, 
  deleteHighlight 
} from '../controllers/highlightController';

const router = Router();

router.use(authenticateToken);

router.post('/', createHighlight);
router.get('/pdf/:pdfUuid', getHighlights);
router.get('/:id', getHighlight);
router.put('/:id', updateHighlight);
router.delete('/:id', deleteHighlight);

export default router;
