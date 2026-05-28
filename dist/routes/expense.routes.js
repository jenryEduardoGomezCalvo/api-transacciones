"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const expense_controller_1 = require("../controllers/expense.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const router = (0, express_1.Router)();
router.post('/', auth_middleware_1.authenticate, expense_controller_1.createExpense);
router.get('/', auth_middleware_1.authenticate, expense_controller_1.getGroupExpenses);
router.get('/:id', auth_middleware_1.authenticate, expense_controller_1.getExpenseById);
router.put('/:id', auth_middleware_1.authenticate, expense_controller_1.updateExpense);
router.delete('/:id', auth_middleware_1.authenticate, expense_controller_1.deleteExpense);
exports.default = router;
//# sourceMappingURL=expense.routes.js.map