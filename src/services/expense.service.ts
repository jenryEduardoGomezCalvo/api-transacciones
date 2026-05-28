import Expense from '../models/expense.model';
import ExpenseSplit from '../models/expenseSplit.model';
import GroupMember from '../models/groupMember.model';
import User from '../models/user.model';
import Group from '../models/group.model';

export class ExpenseService {
  async create(
    groupId: string,
    paidBy: string,
    title: string,
    amount: number,
    date: string,
    description?: string,
    category?: string,
    splits?: { user_id: string; amount_owed: number }[]
  ): Promise<Expense> {
    const group = await Group.findByPk(groupId);
    if (!group) {
      throw Object.assign(new Error('Grupo no encontrado'), { statusCode: 404 });
    }

    const expense = await Expense.create({
      group_id: groupId,
      paid_by: paidBy,
      title,
      description: description || null,
      amount,
      category: (category as any) || 'other',
      date,
    });

    // Si no se proporcionan splits, dividir equitativamente entre todos los miembros
    if (!splits || splits.length === 0) {
      const members = await GroupMember.findAll({ where: { group_id: groupId } });
      const splitAmount = Number((amount / members.length).toFixed(2));
      const remainder = Number((amount - splitAmount * (members.length - 1)).toFixed(2));

      members.forEach(async (member, index) => {
        await ExpenseSplit.create({
          expense_id: expense.id,
          user_id: member.user_id,
          amount_owed: index === members.length - 1 ? remainder : splitAmount,
        });
      });
    } else {
      for (const split of splits) {
        await ExpenseSplit.create({
          expense_id: expense.id,
          user_id: split.user_id,
          amount_owed: split.amount_owed,
        });
      }
    }

    return this.getById(expense.id);
  }

  async getByGroup(groupId: string): Promise<Expense[]> {
    const expenses = await Expense.findAll({
      where: { group_id: groupId },
      include: [
        { model: User, as: 'payer', attributes: ['id', 'name', 'email'] },
        {
          model: ExpenseSplit,
          as: 'splits',
          include: [{ model: User, as: 'user', attributes: ['id', 'name', 'email'] }],
        },
      ],
      order: [['date', 'DESC']],
    });

    return expenses;
  }

  async getById(expenseId: string): Promise<Expense> {
    const expense = await Expense.findByPk(expenseId, {
      include: [
        { model: User, as: 'payer', attributes: ['id', 'name', 'email'] },
        {
          model: ExpenseSplit,
          as: 'splits',
          include: [{ model: User, as: 'user', attributes: ['id', 'name', 'email'] }],
        },
      ],
    });

    if (!expense) {
      throw Object.assign(new Error('Gasto no encontrado'), { statusCode: 404 });
    }

    return expense;
  }

  async update(
    expenseId: string,
    data: Partial<Expense>,
    splits?: { user_id: string; amount_owed: number }[]
  ): Promise<Expense> {
    const expense = await Expense.findByPk(expenseId);

    if (!expense) {
      throw Object.assign(new Error('Gasto no encontrado'), { statusCode: 404 });
    }

    await expense.update(data);

    if (splits) {
      await ExpenseSplit.destroy({ where: { expense_id: expenseId } });

      for (const split of splits) {
        await ExpenseSplit.create({
          expense_id: expenseId,
          user_id: split.user_id,
          amount_owed: split.amount_owed,
        });
      }
    }

    return this.getById(expenseId);
  }

  async delete(expenseId: string): Promise<void> {
    const expense = await Expense.findByPk(expenseId);

    if (!expense) {
      throw Object.assign(new Error('Gasto no encontrado'), { statusCode: 404 });
    }

    await ExpenseSplit.destroy({ where: { expense_id: expenseId } });
    await expense.destroy();
  }
}

export const expenseService = new ExpenseService();
