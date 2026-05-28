import { Model, Optional } from 'sequelize';
interface PaymentAttributes {
    id: string;
    group_id: string;
    from_user_id: string;
    to_user_id: string;
    amount: number;
    note: string | null;
    paid_at: string;
    created_at?: Date;
}
interface PaymentCreationAttributes extends Optional<PaymentAttributes, 'id' | 'note' | 'created_at'> {
}
declare class Payment extends Model<PaymentAttributes, PaymentCreationAttributes> implements PaymentAttributes {
    id: string;
    group_id: string;
    from_user_id: string;
    to_user_id: string;
    amount: number;
    note: string | null;
    paid_at: string;
    readonly created_at: Date;
}
export default Payment;
//# sourceMappingURL=payment.model.d.ts.map