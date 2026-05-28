import { Request, Response, NextFunction } from 'express';
import { expenseService } from '../services/expense.service';
import { groupService } from '../services/group.service';

export const createExpense = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { groupId } = req.params;
    const { title, amount, date, description, category, splits } = req.body;

    await groupService.requireMembership(groupId, req.user!.id);

    if (!title || !amount || !date) {
      res.status(400).json({ success: false, message: 'Título, monto y fecha son requeridos' });
      return;
    }

    const expense = await expenseService.create(groupId, req.user!.id, title, amount, date, description, category, splits);

    res.status(201).json({ success: true, data: expense, message: 'Gasto registrado' });
  } catch (error: any) {
    next(error);
  }
};

export const getGroupExpenses = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { groupId } = req.params;

    await groupService.requireMembership(groupId, req.user!.id);

    const expenses = await expenseService.getByGroup(groupId);

    res.json({ success: true, data: expenses });
  } catch (error: any) {
    next(error);
  }
};

export const getExpenseById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { groupId, id } = req.params;

    await groupService.requireMembership(groupId, req.user!.id);

    const expense = await expenseService.getById(id);

    res.json({ success: true, data: expense });
  } catch (error: any) {
    next(error);
  }
};

export const updateExpense = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { groupId, id } = req.params;
    const { title, amount, date, description, category, splits } = req.body;

    await groupService.requireMembership(groupId, req.user!.id);

    const updateData: any = {};
    if (title !== undefined) updateData.title = title;
    if (amount !== undefined) updateData.amount = amount;
    if (date !== undefined) updateData.date = date;
    if (description !== undefined) updateData.description = description;
    if (category !== undefined) updateData.category = category;

    const expense = await expenseService.update(id, updateData, splits);

    res.json({ success: true, data: expense, message: 'Gasto actualizado' });
  } catch (error: any) {
    next(error);
  }
};

export const deleteExpense = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { groupId, id } = req.params;

    await groupService.requireMembership(groupId, req.user!.id);

    await expenseService.delete(id);

    res.json({ success: true, message: 'Gasto eliminado' });
  } catch (error: any) {
    next(error);
  }
};
