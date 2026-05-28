"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
class Payment extends sequelize_1.Model {
}
Payment.init({
    id: {
        type: sequelize_1.DataTypes.UUID,
        defaultValue: sequelize_1.DataTypes.UUIDV4,
        primaryKey: true,
    },
    group_id: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
    },
    from_user_id: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
    },
    to_user_id: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
    },
    amount: {
        type: sequelize_1.DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    note: {
        type: sequelize_1.DataTypes.STRING(300),
        allowNull: true,
    },
    paid_at: {
        type: sequelize_1.DataTypes.DATEONLY,
        allowNull: false,
    },
}, {
    sequelize: database_1.default,
    tableName: 'payments',
    underscored: true,
});
exports.default = Payment;
//# sourceMappingURL=payment.model.js.map