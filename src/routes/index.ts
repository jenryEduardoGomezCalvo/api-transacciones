import { Router } from 'express';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import groupRoutes from './group.routes';
import expenseRoutes from './expense.routes';
import paymentRoutes from './payment.routes';
import { getBalances } from '../controllers/balance.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/groups', groupRoutes);
router.use('/groups/:groupId/expenses', expenseRoutes);
router.use('/groups/:groupId/payments', paymentRoutes);
router.get('/groups/:groupId/balances', authenticate, getBalances);

export default router;
