import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface GroupAttributes {
  id: string;
  name: string;
  description: string | null;
  currency: string;
  created_by: string;
  created_at?: Date;
  updated_at?: Date;
}

interface GroupCreationAttributes extends Optional<GroupAttributes, 'id' | 'description' | 'currency' | 'created_at' | 'updated_at'> {}

class Group extends Model<GroupAttributes, GroupCreationAttributes> implements GroupAttributes {
  public id!: string;
  public name!: string;
  public description!: string | null;
  public currency!: string;
  public created_by!: string;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Group.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    currency: {
      type: DataTypes.STRING(3),
      defaultValue: 'MXN',
    },
    created_by: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'groups',
    underscored: true,
  }
);

export default Group;
