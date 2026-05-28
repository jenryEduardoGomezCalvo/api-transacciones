"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUser = exports.getUserById = void 0;
const user_model_1 = __importDefault(require("../models/user.model"));
const getUserById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await user_model_1.default.findByPk(id, {
            attributes: { exclude: ['password'] },
        });
        if (!user) {
            res.status(404).json({ success: false, message: 'Usuario no encontrado' });
            return;
        }
        res.json({ success: true, data: user });
    }
    catch (error) {
        next(error);
    }
};
exports.getUserById = getUserById;
const updateUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (req.user.id !== id) {
            res.status(403).json({ success: false, message: 'No puedes modificar los datos de otro usuario' });
            return;
        }
        const { name, avatar_url } = req.body;
        const updateData = {};
        if (name !== undefined)
            updateData.name = name;
        if (avatar_url !== undefined)
            updateData.avatar_url = avatar_url;
        if (Object.keys(updateData).length === 0) {
            res.status(400).json({ success: false, message: 'No hay campos para actualizar' });
            return;
        }
        const user = await user_model_1.default.findByPk(id);
        if (!user) {
            res.status(404).json({ success: false, message: 'Usuario no encontrado' });
            return;
        }
        await user.update(updateData);
        const updatedUser = await user_model_1.default.findByPk(id, {
            attributes: { exclude: ['password'] },
        });
        res.json({ success: true, data: updatedUser, message: 'Usuario actualizado' });
    }
    catch (error) {
        next(error);
    }
};
exports.updateUser = updateUser;
//# sourceMappingURL=user.controller.js.map