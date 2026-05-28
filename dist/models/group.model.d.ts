import { Model, Optional } from 'sequelize';
interface GroupAttributes {
    id: string;
    name: string;
    description: string | null;
    currency: string;
    created_by: string;
    created_at?: Date;
    updated_at?: Date;
}
interface GroupCreationAttributes extends Optional<GroupAttributes, 'id' | 'description' | 'currency' | 'created_at' | 'updated_at'> {
}
declare class Group extends Model<GroupAttributes, GroupCreationAttributes> implements GroupAttributes {
    id: string;
    name: string;
    description: string | null;
    currency: string;
    created_by: string;
    readonly created_at: Date;
    readonly updated_at: Date;
}
export default Group;
//# sourceMappingURL=group.model.d.ts.map