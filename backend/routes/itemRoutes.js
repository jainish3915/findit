import { Router } from 'express';
import { createItem, deleteItem, getItem, getItems, getStats, updateItem, updateStatus } from '../controllers/itemController.js';
import { validateItemPayload, validateListQuery } from '../middleware/validateItem.js';

const router = Router();
router.route('/').get(validateListQuery, getItems).post(validateItemPayload({ allowStatus: false }), createItem);
router.get('/stats', getStats);
router.route('/:id').get(getItem).put(validateItemPayload({ partial: true, allowStatus: false }), updateItem).delete(deleteItem);
router.patch('/:id/status', updateStatus);
export default router;
