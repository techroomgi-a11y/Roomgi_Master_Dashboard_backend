import express from 'express';
import { 
  getAllProperties, 
  createProperty, 
  updateProperty, 
  deleteProperty,
  blockProperty
} from '../controllers/propertyController.js';
import { upload } from '../middlewares/multer.middleware.js';

const router = express.Router();

router.get('/', getAllProperties);
router.post('/', upload.array('images', 5), createProperty);
router.patch('/:id', upload.array('images', 5), updateProperty); 
router.patch('/:id/block', blockProperty);
router.delete('/:id', deleteProperty); 

export default router;
