import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface ExpenseSplitAttributes {
  id: string;
  expense_id: string;
  user_id: string;
  amount_owed: number;
  is_settled: boolean;
  created_at?: Date;
  updated_at?: Date;
}

interface ExpenseSplitCreationAttributes extends Optional<ExpenseSplitAttributes, 'id' | 'is_settled' | 'created_at' | 'updated_at'> {}

class ExpenseSplit extends Model<ExpenseSplitAttributes, ExpenseSplitCreationAttributes> implements ExpenseSplitAttributes {
  public id!: string;
  public expense_id!: string;
  public user_id!: string;
  public amount_owed!: number;
  public is_settled!: boolean;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

ExpenseSplit.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    expense_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    amount_owed: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    is_settled: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    sequelize,
    tableName: 'expense_splits',
    underscored: true,
  }
);

export default ExpenseSplit;
