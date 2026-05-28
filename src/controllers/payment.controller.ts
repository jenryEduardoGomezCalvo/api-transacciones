import { Request, Response, NextFunction } from 'express';
import Payment from '../models/payment.model';
import User from '../models/user.model';
import { groupService } from '../services/group.service';

export const createPayment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { groupId } = req.params;
    const { to_user_id, amount, paid_at, note } = req.body;

    await groupService.requireMembership(groupId, req.user!.id);

    if (!to_user_id || !amount || !paid_at) {
      res.status(400).json({ success: false, message: 'Destinatario, monto y fecha son requeridos' });
      return;
    }

    // Verificar que el destinatario es miembro del grupo
    const isToMember = await groupService.isMember(groupId, to_user_id);
    if (!isToMember) {
      res.status(400).json({ success: false, message: 'El destinatario no es miembro del grupo' });
      return;
    }

    if (req.user!.id === to_user_id) {
      res.status(400).json({ success: false, message: 'No puedes hacerte un pago a ti mismo' });
      return;
    }

    const payment = await Payment.create({
      group_id: groupId,
      from_user_id: req.user!.id,
      to_user_id,
      amount,
      note: note || null,
      paid_at,
    });

    const paymentWithUsers = await Payment.findByPk(payment.id, {
      include: [
        { model: User, as: 'fromUser', attributes: ['id', 'name'] },
        { model: User, as: 'toUser', attributes: ['id', 'name'] },
      ],
    });

    res.status(201).json({
      success: true,
      data: paymentWithUsers,
      message: 'Pago registrado',
    });
  } catch (error: any) {
    next(error);
  }
};

export const getGroupPayments = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { groupId } = req.params;

    await groupService.requireMembership(groupId, req.user!.id);

    const payments = await Payment.findAll({
      where: { group_id: groupId },
      include: [
        { model: User, as: 'fromUser', attributes: ['id', 'name'] },
        { model: User, as: 'toUser', attributes: ['id', 'name'] },
      ],
      order: [['paid_at', 'DESC']],
    });

    res.json({ success: true, data: payments });
  } catch (error: any) {
    next(error);
  }
};
