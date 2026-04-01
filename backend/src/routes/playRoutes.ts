import express from 'express';
import { getPlays, addReview } from '../controllers/playController';

const router = express.Router();

// GET /api/plays -> Tüm oyunları listeler
router.get('/', getPlays);

// POST /api/plays/:playId/reviews -> Belirli bir oyuna yorum ve puan ekler (IMDb katmanı)
router.post('/:playId/reviews', addReview);

export default router;
