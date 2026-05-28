"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.groupService = exports.GroupService = void 0;
const group_model_1 = __importDefault(require("../models/group.model"));
const groupMember_model_1 = __importDefault(require("../models/groupMember.model"));
const user_model_1 = __importDefault(require("../models/user.model"));
const sequelize_1 = require("sequelize");
class GroupService {
    async create(name, description, currency, userId) {
        const group = await group_model_1.default.create({
            name,
            description: description || null,
            currency: currency || 'MXN',
            created_by: userId,
        });
        await groupMember_model_1.default.create({
            group_id: group.id,
            user_id: userId,
            role: 'admin',
        });
        return group;
    }
    async getUserGroups(userId) {
        const memberships = await groupMember_model_1.default.findAll({
            where: { user_id: userId },
            attributes: ['group_id'],
        });
        const groupIds = memberships.map((m) => m.group_id);
        const groups = await group_model_1.default.findAll({
            where: { id: { [sequelize_1.Op.in]: groupIds } },
            include: [
                { model: user_model_1.default, as: 'creator', attributes: ['id', 'name', 'email'] },
                { model: groupMember_model_1.default, as: 'members', include: [{ model: user_model_1.default, as: 'user', attributes: ['id', 'name', 'email', 'avatar_url'] }] },
            ],
            order: [['created_at', 'DESC']],
        });
        return groups;
    }
    async getById(groupId) {
        const group = await group_model_1.default.findByPk(groupId, {
            include: [
                { model: user_model_1.default, as: 'creator', attributes: ['id', 'name', 'email'] },
                { model: groupMember_model_1.default, as: 'members', include: [{ model: user_model_1.default, as: 'user', attributes: ['id', 'name', 'email', 'avatar_url'] }] },
            ],
        });
        if (!group) {
            throw Object.assign(new Error('Grupo no encontrado'), { statusCode: 404 });
        }
        return group;
    }
    async update(groupId, data) {
        const group = await group_model_1.default.findByPk(groupId);
        if (!group) {
            throw Object.assign(new Error('Grupo no encontrado'), { statusCode: 404 });
        }
        await group.update(data);
        return group;
    }
    async delete(groupId) {
        const group = await group_model_1.default.findByPk(groupId);
        if (!group) {
            throw Object.assign(new Error('Grupo no encontrado'), { statusCode: 404 });
        }
        await group.destroy();
    }
    async addMember(groupId, email) {
        const group = await group_model_1.default.findByPk(groupId);
        if (!group) {
            throw Object.assign(new Error('Grupo no encontrado'), { statusCode: 404 });
        }
        const user = await user_model_1.default.findOne({ where: { email } });
        if (!user) {
            throw Object.assign(new Error('Usuario no encontrado con ese correo'), { statusCode: 404 });
        }
        const existingMember = await groupMember_model_1.default.findOne({
            where: { group_id: groupId, user_id: user.id },
        });
        if (existingMember) {
            throw Object.assign(new Error('El usuario ya es miembro del grupo'), { statusCode: 400 });
        }
        const member = await groupMember_model_1.default.create({
            group_id: groupId,
            user_id: user.id,
            role: 'member',
        });
        return member;
    }
    async removeMember(groupId, userId) {
        const member = await groupMember_model_1.default.findOne({
            where: { group_id: groupId, user_id: userId },
        });
        if (!member) {
            throw Object.assign(new Error('El usuario no es miembro del grupo'), { statusCode: 404 });
        }
        if (member.role === 'admin') {
            throw Object.assign(new Error('No se puede eliminar al administrador del grupo'), { statusCode: 400 });
        }
        await member.destroy();
    }
    async isMember(groupId, userId) {
        const member = await groupMember_model_1.default.findOne({
            where: { group_id: groupId, user_id: userId },
        });
        return !!member;
    }
    async requireMembership(groupId, userId) {
        const isMember = await this.isMember(groupId, userId);
        if (!isMember) {
            throw Object.assign(new Error('No eres miembro de este grupo'), { statusCode: 403 });
        }
    }
}
exports.GroupService = GroupService;
exports.groupService = new GroupService();
//# sourceMappingURL=group.service.js.map