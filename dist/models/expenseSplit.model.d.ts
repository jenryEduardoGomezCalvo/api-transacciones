import { Model, Optional } from 'sequelize';
interface ExpenseSplitAttributes {
    id: string;
    expense_id: string;
    user_id: string;
    amount_owed: number;
    is_settled: boolean;
    created_at?: Date;
    updated_at?: Date;
}
interface ExpenseSplitCreationAttributes extends Optional<ExpenseSplitAttributes, 'id' | 'is_settled' | 'created_at' | 'updated_at'> {
}
declare class ExpenseSplit extends Model<ExpenseSplitAttributes, ExpenseSplitCreationAttributes> implements ExpenseSplitAttributes {
    id: string;
    expense_id: string;
    user_id: string;
    amount_owed: number;
    is_settled: boolean;
    readonly created_at: Date;
    readonly updated_at: Date;
}
export default ExpenseSplit;
//# sourceMappingURL=expenseSplit.model.d.ts.map