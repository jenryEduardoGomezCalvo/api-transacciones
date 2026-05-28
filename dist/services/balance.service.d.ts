interface BalanceItem {
    from_user: {
        id: string;
        name: string;
    };
    to_user: {
        id: string;
        name: string;
    };
    amount: number;
}
export declare class BalanceService {
    calculateBalances(groupId: string): Promise<BalanceItem[]>;
}
export declare const balanceService: BalanceService;
export {};
//# sourceMappingURL=balance.service.d.ts.map