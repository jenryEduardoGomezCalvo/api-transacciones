import { Request, Response, NextFunction } from 'express';
import { balanceService } from '../services/balance.service';
import { groupService } from '../services/group.service';

export const getBalances = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { groupId } = req.params;

    await groupService.requireMembership(groupId, req.user!.id);

    const balances = await balanceService.calculateBalances(groupId);

    res.json({ success: true, data: balances });
  } catch (error: any) {
    next(error);
  }
};
