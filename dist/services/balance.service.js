"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.balanceService = exports.BalanceService = void 0;
const expense_model_1 = __importDefault(require("../models/expense.model"));
const expenseSplit_model_1 = __importDefault(require("../models/expenseSplit.model"));
const payment_model_1 = __importDefault(require("../models/payment.model"));
const groupMember_model_1 = __importDefault(require("../models/groupMember.model"));
const user_model_1 = __importDefault(require("../models/user.model"));
class BalanceService {
    async calculateBalances(groupId) {
        // 1. Obtener todos los gastos del grupo
        const expenses = await expense_model_1.default.findAll({
            where: { group_id: groupId },
            include: [{ model: expenseSplit_model_1.default, as: 'splits' }],
        });
        // 2. Obtener todos los pagos (liquidaciones) del grupo
        const payments = await payment_model_1.default.findAll({ where: { group_id: groupId } });
        // 3. Obtener miembros del grupo
        const members = await groupMember_model_1.default.findAll({
            where: { group_id: groupId },
            include: [{ model: user_model_1.default, as: 'user', attributes: ['id', 'name'] }],
        });
        const memberIds = members.map((m) => m.user_id);
        // 4. Calcular deuda neta por usuario
        // neto = total_que_pagó - total_que_le_corresponde_pagar
        const netBalances = {};
        for (const memberId of memberIds) {
            netBalances[memberId] = 0;
        }
        for (const expense of expenses) {
            const amount = Number(expense.amount);
            // Quien pagó tiene un crédito (balance positivo)
            netBalances[expense.paid_by] = (netBalances[expense.paid_by] || 0) + amount;
            const splits = expense.splits || [];
            for (const split of splits) {
                // Quien debe tiene un débito (balance negativo)
                netBalances[split.user_id] = (netBalances[split.user_id] || 0) - Number(split.amount_owed);
            }
        }
        // 5. Restar pagos ya realizados (liquidaciones)
        for (const payment of payments) {
            const amount = Number(payment.amount);
            netBalances[payment.from_user_id] = (netBalances[payment.from_user_id] || 0) + amount;
            netBalances[payment.to_user_id] = (netBalances[payment.to_user_id] || 0) - amount;
        }
        // 6. Simplificar deudas - algoritmo greedy
        const debtors = [];
        const creditors = [];
        for (const [userId, balance] of Object.entries(netBalances)) {
            const rounded = Math.round(balance * 100) / 100;
            if (rounded < -0.01) {
                debtors.push({ id: userId, amount: Math.abs(rounded) });
            }
            else if (rounded > 0.01) {
                creditors.push({ id: userId, amount: rounded });
            }
        }
        // Ordenar de mayor a menor deuda/crédito
        debtors.sort((a, b) => b.amount - a.amount);
        creditors.sort((a, b) => b.amount - a.amount);
        // Mapa de nombres de usuario
        const userNames = {};
        for (const member of members) {
            const memberUser = member.user;
            userNames[member.user_id] = memberUser ? memberUser.name : 'Desconocido';
        }
        const result = [];
        let i = 0;
        let j = 0;
        while (i < debtors.length && j < creditors.length) {
            const debtor = debtors[i];
            const creditor = creditors[j];
            const paymentAmount = Math.min(debtor.amount, creditor.amount);
            const roundedAmount = Math.round(paymentAmount * 100) / 100;
            if (roundedAmount > 0.01) {
                result.push({
                    from_user: { id: debtor.id, name: userNames[debtor.id] || 'Desconocido' },
                    to_user: { id: creditor.id, name: userNames[creditor.id] || 'Desconocido' },
                    amount: roundedAmount,
                });
            }
            debtor.amount -= paymentAmount;
            creditor.amount -= paymentAmount;
            if (debtor.amount < 0.01)
                i++;
            if (creditor.amount < 0.01)
                j++;
        }
        return result;
    }
}
exports.BalanceService = BalanceService;
exports.balanceService = new BalanceService();
//# sourceMappingURL=balance.service.js.map