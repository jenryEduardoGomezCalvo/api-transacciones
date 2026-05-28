import Expense from '../models/expense.model';
export declare class ExpenseService {
    create(groupId: string, paidBy: string, title: string, amount: number, date: string, description?: string, category?: string, splits?: {
        user_id: string;
        amount_owed: number;
    }[]): Promise<Expense>;
    getByGroup(groupId: string): Promise<Expense[]>;
    getById(expenseId: string): Promise<Expense>;
    update(expenseId: string, data: Partial<Expense>, splits?: {
        user_id: string;
        amount_owed: number;
    }[]): Promise<Expense>;
    delete(expenseId: string): Promise<void>;
}
export declare const expenseService: ExpenseService;
//# sourceMappingURL=expense.service.d.ts.map