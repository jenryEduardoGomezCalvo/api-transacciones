import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import User from '../models/user.model';

const SALT_ROUNDS = 10;

export class AuthService {
  async register(name: string, email: string, password: string): Promise<{ user: User; token: string }> {
    const existing = await User.findOne({ where: { email } });

    if (existing) {
      throw Object.assign(new Error('El correo electrónico ya está registrado'), { statusCode: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await User.create({ name, email, password: hashedPassword });

    const token = this.generateToken(user);

    const userWithoutPassword = user.toJSON();
    delete (userWithoutPassword as any).password;

    return { user: userWithoutPassword as User, token };
  }

  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    const user = await User.findOne({ where: { email } });

    if (!user) {
      throw Object.assign(new Error('Credenciales inválidas'), { statusCode: 401 });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw Object.assign(new Error('Credenciales inválidas'), { statusCode: 401 });
    }

    const token = this.generateToken(user);

    const userWithoutPassword = user.toJSON();
    delete (userWithoutPassword as any).password;

    return { user: userWithoutPassword as User, token };
  }

  async getMe(userId: string): Promise<User> {
    const user = await User.findByPk(userId, {
      attributes: { exclude: ['password'] },
    });

    if (!user) {
      throw Object.assign(new Error('Usuario no encontrado'), { statusCode: 404 });
    }

    return user;
  }

  private generateToken(user: User): string {
    return jwt.sign(
      { id: user.id, email: user.email },
      env.JWT_SECRET,
      { expiresIn: '7d' }
    );
  }
}

export const authService = new AuthService();
