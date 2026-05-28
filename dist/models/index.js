"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Payment = exports.ExpenseSplit = exports.Expense = exports.GroupMember = exports.Group = exports.User = void 0;
const user_model_1 = __importDefault(require("./user.model"));
exports.User = user_model_1.default;
const group_model_1 = __importDefault(require("./group.model"));
exports.Group = group_model_1.default;
const groupMember_model_1 = __importDefault(require("./groupMember.model"));
exports.GroupMember = groupMember_model_1.default;
const expense_model_1 = __importDefault(require("./expense.model"));
exports.Expense = expense_model_1.default;
const expenseSplit_model_1 = __importDefault(require("./expenseSplit.model"));
exports.ExpenseSplit = expenseSplit_model_1.default;
const payment_model_1 = __importDefault(require("./payment.model"));
exports.Payment = payment_model_1.default;
// User -> Groups (como creador)
user_model_1.default.hasMany(group_model_1.default, { foreignKey: 'created_by', as: 'createdGroups' });
group_model_1.default.belongsTo(user_model_1.default, { foreignKey: 'created_by', as: 'creator' });
// User -> GroupMembers
user_model_1.default.hasMany(groupMember_model_1.default, { foreignKey: 'user_id', as: 'memberships' });
groupMember_model_1.default.belongsTo(user_model_1.default, { foreignKey: 'user_id', as: 'user' });
// Group -> GroupMembers
group_model_1.default.hasMany(groupMember_model_1.default, { foreignKey: 'group_id', as: 'members' });
groupMember_model_1.default.belongsTo(group_model_1.default, { foreignKey: 'group_id', as: 'group' });
// Group -> Expenses
group_model_1.default.hasMany(expense_model_1.default, { foreignKey: 'group_id', as: 'expenses' });
expense_model_1.default.belongsTo(group_model_1.default, { foreignKey: 'group_id', as: 'group' });
// User -> Expenses (como quien pagó)
user_model_1.default.hasMany(expense_model_1.default, { foreignKey: 'paid_by', as: 'paidExpenses' });
expense_model_1.default.belongsTo(user_model_1.default, { foreignKey: 'paid_by', as: 'payer' });
// Expense -> ExpenseSplits
expense_model_1.default.hasMany(expenseSplit_model_1.default, { foreignKey: 'expense_id', as: 'splits' });
expenseSplit_model_1.default.belongsTo(expense_model_1.default, { foreignKey: 'expense_id', as: 'expense' });
// User -> ExpenseSplits
user_model_1.default.hasMany(expenseSplit_model_1.default, { foreignKey: 'user_id', as: 'splits' });
expenseSplit_model_1.default.belongsTo(user_model_1.default, { foreignKey: 'user_id', as: 'user' });
// Group -> Payments
group_model_1.default.hasMany(payment_model_1.default, { foreignKey: 'group_id', as: 'payments' });
payment_model_1.default.belongsTo(group_model_1.default, { foreignKey: 'group_id', as: 'group' });
// User -> Payments (como from)
user_model_1.default.hasMany(payment_model_1.default, { foreignKey: 'from_user_id', as: 'paymentsMade' });
payment_model_1.default.belongsTo(user_model_1.default, { foreignKey: 'from_user_id', as: 'fromUser' });
// User -> Payments (como to)
user_model_1.default.hasMany(payment_model_1.default, { foreignKey: 'to_user_id', as: 'paymentsReceived' });
payment_model_1.default.belongsTo(user_model_1.default, { foreignKey: 'to_user_id', as: 'toUser' });
//# sourceMappingURL=index.js.map