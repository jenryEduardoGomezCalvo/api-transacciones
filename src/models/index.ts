import User from './user.model';
import Group from './group.model';
import GroupMember from './groupMember.model';
import Expense from './expense.model';
import ExpenseSplit from './expenseSplit.model';
import Payment from './payment.model';

// User -> Groups (como creador)
User.hasMany(Group, { foreignKey: 'created_by', as: 'createdGroups' });
Group.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

// User -> GroupMembers
User.hasMany(GroupMember, { foreignKey: 'user_id', as: 'memberships' });
GroupMember.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Group -> GroupMembers
Group.hasMany(GroupMember, { foreignKey: 'group_id', as: 'members' });
GroupMember.belongsTo(Group, { foreignKey: 'group_id', as: 'group' });

// Group -> Expenses
Group.hasMany(Expense, { foreignKey: 'group_id', as: 'expenses' });
Expense.belongsTo(Group, { foreignKey: 'group_id', as: 'group' });

// User -> Expenses (como quien pagó)
User.hasMany(Expense, { foreignKey: 'paid_by', as: 'paidExpenses' });
Expense.belongsTo(User, { foreignKey: 'paid_by', as: 'payer' });

// Expense -> ExpenseSplits
Expense.hasMany(ExpenseSplit, { foreignKey: 'expense_id', as: 'splits' });
ExpenseSplit.belongsTo(Expense, { foreignKey: 'expense_id', as: 'expense' });

// User -> ExpenseSplits
User.hasMany(ExpenseSplit, { foreignKey: 'user_id', as: 'splits' });
ExpenseSplit.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Group -> Payments
Group.hasMany(Payment, { foreignKey: 'group_id', as: 'payments' });
Payment.belongsTo(Group, { foreignKey: 'group_id', as: 'group' });

// User -> Payments (como from)
User.hasMany(Payment, { foreignKey: 'from_user_id', as: 'paymentsMade' });
Payment.belongsTo(User, { foreignKey: 'from_user_id', as: 'fromUser' });

// User -> Payments (como to)
User.hasMany(Payment, { foreignKey: 'to_user_id', as: 'paymentsReceived' });
Payment.belongsTo(User, { foreignKey: 'to_user_id', as: 'toUser' });

export { User, Group, GroupMember, Expense, ExpenseSplit, Payment };
