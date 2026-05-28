import { Router } from 'express';
import { getUserById, updateUser } from '../controllers/user.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

router.get('/:id', authenticate, getUserById);
router.put('/:id', authenticate, updateUser);

export default router;
