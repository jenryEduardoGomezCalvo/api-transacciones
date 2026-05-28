"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteExpense = exports.updateExpense = exports.getExpenseById = exports.getGroupExpenses = exports.createExpense = void 0;
const expense_service_1 = require("../services/expense.service");
const group_service_1 = require("../services/group.service");
const createExpense = async (req, res, next) => {
    try {
        const { groupId } = req.params;
        const { title, amount, date, description, category, splits } = req.body;
        await group_service_1.groupService.requireMembership(groupId, req.user.id);
        if (!title || !amount || !date) {
            res.status(400).json({ success: false, message: 'Título, monto y fecha son requeridos' });
            return;
        }
        const expense = await expense_service_1.expenseService.create(groupId, req.user.id, title, amount, date, description, category, splits);
        res.status(201).json({ success: true, data: expense, message: 'Gasto registrado' });
    }
    catch (error) {
        next(error);
    }
};
exports.createExpense = createExpense;
const getGroupExpenses = async (req, res, next) => {
    try {
        const { groupId } = req.params;
        await group_service_1.groupService.requireMembership(groupId, req.user.id);
        const expenses = await expense_service_1.expenseService.getByGroup(groupId);
        res.json({ success: true, data: expenses });
    }
    catch (error) {
        next(error);
    }
};
exports.getGroupExpenses = getGroupExpenses;
const getExpenseById = async (req, res, next) => {
    try {
        const { groupId, id } = req.params;
        await group_service_1.groupService.requireMembership(groupId, req.user.id);
        const expense = await expense_service_1.expenseService.getById(id);
        res.json({ success: true, data: expense });
    }
    catch (error) {
        next(error);
    }
};
exports.getExpenseById = getExpenseById;
const updateExpense = async (req, res, next) => {
    try {
        const { groupId, id } = req.params;
        const { title, amount, date, description, category, splits } = req.body;
        await group_service_1.groupService.requireMembership(groupId, req.user.id);
        const updateData = {};
        if (title !== undefined)
            updateData.title = title;
        if (amount !== undefined)
            updateData.amount = amount;
        if (date !== undefined)
            updateData.date = date;
        if (description !== undefined)
            updateData.description = description;
        if (category !== undefined)
            updateData.category = category;
        const expense = await expense_service_1.expenseService.update(id, updateData, splits);
        res.json({ success: true, data: expense, message: 'Gasto actualizado' });
    }
    catch (error) {
        next(error);
    }
};
exports.updateExpense = updateExpense;
const deleteExpense = async (req, res, next) => {
    try {
        const { groupId, id } = req.params;
        await group_service_1.groupService.requireMembership(groupId, req.user.id);
        await expense_service_1.expenseService.delete(id);
        res.json({ success: true, message: 'Gasto eliminado' });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteExpense = deleteExpense;
//# sourceMappingURL=expense.controller.js.map