"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMe = exports.login = exports.register = void 0;
const auth_service_1 = require("../services/auth.service");
const register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            res.status(400).json({ success: false, message: 'Nombre, email y contraseña son requeridos' });
            return;
        }
        if (password.length < 6) {
            res.status(400).json({ success: false, message: 'La contraseña debe tener al menos 6 caracteres' });
            return;
        }
        const result = await auth_service_1.authService.register(name, email, password);
        res.status(201).json({
            success: true,
            data: result,
            message: 'Usuario registrado exitosamente',
        });
    }
    catch (error) {
        next(error);
    }
};
exports.register = register;
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            res.status(400).json({ success: false, message: 'Email y contraseña son requeridos' });
            return;
        }
        const result = await auth_service_1.authService.login(email, password);
        res.json({
            success: true,
            data: result,
            message: 'Inicio de sesión exitoso',
        });
    }
    catch (error) {
        next(error);
    }
};
exports.login = login;
const getMe = async (req, res, next) => {
    try {
        const user = await auth_service_1.authService.getMe(req.user.id);
        res.json({
            success: true,
            data: user,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getMe = getMe;
//# sourceMappingURL=auth.controller.js.map