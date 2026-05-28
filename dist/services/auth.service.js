"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = exports.AuthService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../config/env");
const user_model_1 = __importDefault(require("../models/user.model"));
const SALT_ROUNDS = 10;
class AuthService {
    async register(name, email, password) {
        const existing = await user_model_1.default.findOne({ where: { email } });
        if (existing) {
            throw Object.assign(new Error('El correo electrónico ya está registrado'), { statusCode: 400 });
        }
        const hashedPassword = await bcrypt_1.default.hash(password, SALT_ROUNDS);
        const user = await user_model_1.default.create({ name, email, password: hashedPassword });
        const token = this.generateToken(user);
        const userWithoutPassword = user.toJSON();
        delete userWithoutPassword.password;
        return { user: userWithoutPassword, token };
    }
    async login(email, password) {
        const user = await user_model_1.default.findOne({ where: { email } });
        if (!user) {
            throw Object.assign(new Error('Credenciales inválidas'), { statusCode: 401 });
        }
        const isPasswordValid = await bcrypt_1.default.compare(password, user.password);
        if (!isPasswordValid) {
            throw Object.assign(new Error('Credenciales inválidas'), { statusCode: 401 });
        }
        const token = this.generateToken(user);
        const userWithoutPassword = user.toJSON();
        delete userWithoutPassword.password;
        return { user: userWithoutPassword, token };
    }
    async getMe(userId) {
        const user = await user_model_1.default.findByPk(userId, {
            attributes: { exclude: ['password'] },
        });
        if (!user) {
            throw Object.assign(new Error('Usuario no encontrado'), { statusCode: 404 });
        }
        return user;
    }
    generateToken(user) {
        return jsonwebtoken_1.default.sign({ id: user.id, email: user.email }, env_1.env.JWT_SECRET, { expiresIn: '7d' });
    }
}
exports.AuthService = AuthService;
exports.authService = new AuthService();
//# sourceMappingURL=auth.service.js.map