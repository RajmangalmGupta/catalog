import { Router } from 'express';
import ProductController from '../controllers/ProductController.js';

const router = Router();

router.post('/', ProductController.create);
router.get('/', ProductController.list);
router.get('/:id', ProductController.get);
router.put('/:id', ProductController.update);
router.delete('/:id', ProductController.delete);

// new endpoints for experiment features
router.post('/:id/reviews', ProductController.addReview);
router.post('/:id/stock', ProductController.decrementStock);
router.get('/:id/aggregated', ProductController.aggregated);

export default router;
