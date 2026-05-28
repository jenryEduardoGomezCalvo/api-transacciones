import { Model, Optional } from 'sequelize';
interface ExpenseAttributes {
    id: string;
    group_id: string;
    paid_by: string;
    title: string;
    description: string | null;
    amount: number;
    category: 'food' | 'transport' | 'accommodation' | 'entertainment' | 'health' | 'other';
    date: string;
    created_at?: Date;
    updated_at?: Date;
}
interface ExpenseCreationAttributes extends Optional<ExpenseAttributes, 'id' | 'description' | 'category' | 'created_at' | 'updated_at'> {
}
declare class Expense extends Model<ExpenseAttributes, ExpenseCreationAttributes> implements ExpenseAttributes {
    id: string;
    group_id: string;
    paid_by: string;
    title: string;
    description: string | null;
    amount: number;
    category: 'food' | 'transport' | 'accommodation' | 'entertainment' | 'health' | 'other';
    date: string;
    readonly created_at: Date;
    readonly updated_at: Date;
}
export default Expense;
//# sourceMappingURL=expense.model.d.ts.map