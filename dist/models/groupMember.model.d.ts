import { Model, Optional } from 'sequelize';
interface GroupMemberAttributes {
    id: string;
    group_id: string;
    user_id: string;
    role: 'admin' | 'member';
    joined_at?: Date;
}
interface GroupMemberCreationAttributes extends Optional<GroupMemberAttributes, 'id' | 'role' | 'joined_at'> {
}
declare class GroupMember extends Model<GroupMemberAttributes, GroupMemberCreationAttributes> implements GroupMemberAttributes {
    id: string;
    group_id: string;
    user_id: string;
    role: 'admin' | 'member';
    readonly joined_at: Date;
}
export default GroupMember;
//# sourceMappingURL=groupMember.model.d.ts.map