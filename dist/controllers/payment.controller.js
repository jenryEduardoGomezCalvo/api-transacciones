"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getGroupPayments = exports.createPayment = void 0;
const payment_model_1 = __importDefault(require("../models/payment.model"));
const user_model_1 = __importDefault(require("../models/user.model"));
const group_service_1 = require("../services/group.service");
const createPayment = async (req, res, next) => {
    try {
        const { groupId } = req.params;
        const { to_user_id, amount, paid_at, note } = req.body;
        await group_service_1.groupService.requireMembership(groupId, req.user.id);
        if (!to_user_id || !amount || !paid_at) {
            res.status(400).json({ success: false, message: 'Destinatario, monto y fecha son requeridos' });
            return;
        }
        // Verificar que el destinatario es miembro del grupo
        const isToMember = await group_service_1.groupService.isMember(groupId, to_user_id);
        if (!isToMember) {
            res.status(400).json({ success: false, message: 'El destinatario no es miembro del grupo' });
            return;
        }
        if (req.user.id === to_user_id) {
            res.status(400).json({ success: false, message: 'No puedes hacerte un pago a ti mismo' });
            return;
        }
        const payment = await payment_model_1.default.create({
            group_id: groupId,
            from_user_id: req.user.id,
            to_user_id,
            amount,
            note: note || null,
            paid_at,
        });
        const paymentWithUsers = await payment_model_1.default.findByPk(payment.id, {
            include: [
                { model: user_model_1.default, as: 'fromUser', attributes: ['id', 'name'] },
                { model: user_model_1.default, as: 'toUser', attributes: ['id', 'name'] },
            ],
        });
        res.status(201).json({
            success: true,
            data: paymentWithUsers,
            message: 'Pago registrado',
        });
    }
    catch (error) {
        next(error);
    }
};
exports.createPayment = createPayment;
const getGroupPayments = async (req, res, next) => {
    try {
        const { groupId } = req.params;
        await group_service_1.groupService.requireMembership(groupId, req.user.id);
        const payments = await payment_model_1.default.findAll({
            where: { group_id: groupId },
            include: [
                { model: user_model_1.default, as: 'fromUser', attributes: ['id', 'name'] },
                { model: user_model_1.default, as: 'toUser', attributes: ['id', 'name'] },
            ],
            order: [['paid_at', 'DESC']],
        });
        res.json({ success: true, data: payments });
    }
    catch (error) {
        next(error);
    }
};
exports.getGroupPayments = getGroupPayments;
//# sourceMappingURL=payment.controller.js.map