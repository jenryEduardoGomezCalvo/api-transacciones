"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBalances = void 0;
const balance_service_1 = require("../services/balance.service");
const group_service_1 = require("../services/group.service");
const getBalances = async (req, res, next) => {
    try {
        const { groupId } = req.params;
        await group_service_1.groupService.requireMembership(groupId, req.user.id);
        const balances = await balance_service_1.balanceService.calculateBalances(groupId);
        res.json({ success: true, data: balances });
    }
    catch (error) {
        next(error);
    }
};
exports.getBalances = getBalances;
//# sourceMappingURL=balance.controller.js.map