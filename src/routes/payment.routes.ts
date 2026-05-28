import { Router } from 'express';
import { createPayment, getGroupPayments } from '../controllers/payment.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

router.post('/', authenticate, createPayment);
router.get('/', authenticate, getGroupPayments);

export default router;
