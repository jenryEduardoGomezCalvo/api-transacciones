"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_routes_1 = __importDefault(require("./auth.routes"));
const user_routes_1 = __importDefault(require("./user.routes"));
const group_routes_1 = __importDefault(require("./group.routes"));
const expense_routes_1 = __importDefault(require("./expense.routes"));
const payment_routes_1 = __importDefault(require("./payment.routes"));
const balance_controller_1 = require("../controllers/balance.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const router = (0, express_1.Router)();
router.use('/auth', auth_routes_1.default);
router.use('/users', user_routes_1.default);
router.use('/groups', group_routes_1.default);
router.use('/groups/:groupId/expenses', expense_routes_1.default);
router.use('/groups/:groupId/payments', payment_routes_1.default);
router.get('/groups/:groupId/balances', auth_middleware_1.authenticate, balance_controller_1.getBalances);
exports.default = router;
//# sourceMappingURL=index.js.map