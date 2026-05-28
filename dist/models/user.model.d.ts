import { Model, Optional } from 'sequelize';
interface UserAttributes {
    id: string;
    name: string;
    email: string;
    password: string;
    avatar_url: string | null;
    created_at?: Date;
    updated_at?: Date;
}
interface UserCreationAttributes extends Optional<UserAttributes, 'id' | 'avatar_url' | 'created_at' | 'updated_at'> {
}
declare class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
    id: string;
    name: string;
    email: string;
    password: string;
    avatar_url: string | null;
    readonly created_at: Date;
    readonly updated_at: Date;
}
export default User;
//# sourceMappingURL=user.model.d.ts.map