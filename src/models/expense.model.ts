import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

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

interface ExpenseCreationAttributes extends Optional<ExpenseAttributes, 'id' | 'description' | 'category' | 'created_at' | 'updated_at'> {}

class Expense extends Model<ExpenseAttributes, ExpenseCreationAttributes> implements ExpenseAttributes {
  public id!: string;
  public group_id!: string;
  public paid_by!: string;
  public title!: string;
  public description!: string | null;
  public amount!: number;
  public category!: 'food' | 'transport' | 'accommodation' | 'entertainment' | 'health' | 'other';
  public date!: string;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Expense.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    group_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    paid_by: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    category: {
      type: DataTypes.ENUM('food', 'transport', 'accommodation', 'entertainment', 'health', 'other'),
      defaultValue: 'other',
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'expenses',
    underscored: true,
  }
);

export default Expense;
