import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface GroupMemberAttributes {
  id: string;
  group_id: string;
  user_id: string;
  role: 'admin' | 'member';
  joined_at?: Date;
}

interface GroupMemberCreationAttributes extends Optional<GroupMemberAttributes, 'id' | 'role' | 'joined_at'> {}

class GroupMember extends Model<GroupMemberAttributes, GroupMemberCreationAttributes> implements GroupMemberAttributes {
  public id!: string;
  public group_id!: string;
  public user_id!: string;
  public role!: 'admin' | 'member';
  public readonly joined_at!: Date;
}

GroupMember.init(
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
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM('admin', 'member'),
      defaultValue: 'member',
    },
    joined_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'group_members',
    underscored: true,
    indexes: [
      {
        unique: true,
        fields: ['group_id', 'user_id'],
      },
    ],
  }
);

export default GroupMember;
