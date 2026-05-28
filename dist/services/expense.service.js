"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.expenseService = exports.ExpenseService = void 0;
const expense_model_1 = __importDefault(require("../models/expense.model"));
const expenseSplit_model_1 = __importDefault(require("../models/expenseSplit.model"));
const groupMember_model_1 = __importDefault(require("../models/groupMember.model"));
const user_model_1 = __importDefault(require("../models/user.model"));
const group_model_1 = __importDefault(require("../models/group.model"));
class ExpenseService {
    async create(groupId, paidBy, title, amount, date, description, category, splits) {
        const group = await group_model_1.default.findByPk(groupId);
        if (!group) {
            throw Object.assign(new Error('Grupo no encontrado'), { statusCode: 404 });
        }
        const expense = await expense_model_1.default.create({
            group_id: groupId,
            paid_by: paidBy,
            title,
            description: description || null,
            amount,
            category: category || 'other',
            date,
        });
        // Si no se proporcionan splits, dividir equitativamente entre todos los miembros
        if (!splits || splits.length === 0) {
            const members = await groupMember_model_1.default.findAll({ where: { group_id: groupId } });
            const splitAmount = Number((amount / members.length).toFixed(2));
            const remainder = Number((amount - splitAmount * (members.length - 1)).toFixed(2));
            members.forEach(async (member, index) => {
                await expenseSplit_model_1.default.create({
                    expense_id: expense.id,
                    user_id: member.user_id,
                    amount_owed: index === members.length - 1 ? remainder : splitAmount,
                });
            });
        }
        else {
            for (const split of splits) {
                await expenseSplit_model_1.default.create({
                    expense_id: expense.id,
                    user_id: split.user_id,
                    amount_owed: split.amount_owed,
                });
            }
        }
        return this.getById(expense.id);
    }
    async getByGroup(groupId) {
        const expenses = await expense_model_1.default.findAll({
            where: { group_id: groupId },
            include: [
                { model: user_model_1.default, as: 'payer', attributes: ['id', 'name', 'email'] },
                {
                    model: expenseSplit_model_1.default,
                    as: 'splits',
                    include: [{ model: user_model_1.default, as: 'user', attributes: ['id', 'name', 'email'] }],
                },
            ],
            order: [['date', 'DESC']],
        });
        return expenses;
    }
    async getById(expenseId) {
        const expense = await expense_model_1.default.findByPk(expenseId, {
            include: [
                { model: user_model_1.default, as: 'payer', attributes: ['id', 'name', 'email'] },
                {
                    model: expenseSplit_model_1.default,
                    as: 'splits',
                    include: [{ model: user_model_1.default, as: 'user', attributes: ['id', 'name', 'email'] }],
                },
            ],
        });
        if (!expense) {
            throw Object.assign(new Error('Gasto no encontrado'), { statusCode: 404 });
        }
        return expense;
    }
    async update(expenseId, data, splits) {
        const expense = await expense_model_1.default.findByPk(expenseId);
        if (!expense) {
            throw Object.assign(new Error('Gasto no encontrado'), { statusCode: 404 });
        }
        await expense.update(data);
        if (splits) {
            await expenseSplit_model_1.default.destroy({ where: { expense_id: expenseId } });
            for (const split of splits) {
                await expenseSplit_model_1.default.create({
                    expense_id: expenseId,
                    user_id: split.user_id,
                    amount_owed: split.amount_owed,
                });
            }
        }
        return this.getById(expenseId);
    }
    async delete(expenseId) {
        const expense = await expense_model_1.default.findByPk(expenseId);
        if (!expense) {
            throw Object.assign(new Error('Gasto no encontrado'), { statusCode: 404 });
        }
        await expenseSplit_model_1.default.destroy({ where: { expense_id: expenseId } });
        await expense.destroy();
    }
}
exports.ExpenseService = ExpenseService;
exports.expenseService = new ExpenseService();
//# sourceMappingURL=expense.service.js.map