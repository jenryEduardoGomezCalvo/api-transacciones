import User from '../models/user.model';
export declare class AuthService {
    register(name: string, email: string, password: string): Promise<{
        user: User;
        token: string;
    }>;
    login(email: string, password: string): Promise<{
        user: User;
        token: string;
    }>;
    getMe(userId: string): Promise<User>;
    private generateToken;
}
export declare const authService: AuthService;
//# sourceMappingURL=auth.service.d.ts.map