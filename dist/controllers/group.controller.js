"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeMember = exports.addMember = exports.deleteGroup = exports.updateGroup = exports.getGroupById = exports.getUserGroups = exports.createGroup = void 0;
const group_service_1 = require("../services/group.service");
const createGroup = async (req, res, next) => {
    try {
        const { name, description, currency } = req.body;
        if (!name) {
            res.status(400).json({ success: false, message: 'El nombre del grupo es requerido' });
            return;
        }
        const group = await group_service_1.groupService.create(name, description, currency, req.user.id);
        res.status(201).json({ success: true, data: group, message: 'Grupo creado exitosamente' });
    }
    catch (error) {
        next(error);
    }
};
exports.createGroup = createGroup;
const getUserGroups = async (req, res, next) => {
    try {
        const groups = await group_service_1.groupService.getUserGroups(req.user.id);
        res.json({ success: true, data: groups });
    }
    catch (error) {
        next(error);
    }
};
exports.getUserGroups = getUserGroups;
const getGroupById = async (req, res, next) => {
    try {
        const { id } = req.params;
        await group_service_1.groupService.requireMembership(id, req.user.id);
        const group = await group_service_1.groupService.getById(id);
        res.json({ success: true, data: group });
    }
    catch (error) {
        next(error);
    }
};
exports.getGroupById = getGroupById;
const updateGroup = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, description, currency } = req.body;
        await group_service_1.groupService.requireMembership(id, req.user.id);
        const updateData = {};
        if (name !== undefined)
            updateData.name = name;
        if (description !== undefined)
            updateData.description = description;
        if (currency !== undefined)
            updateData.currency = currency;
        const group = await group_service_1.groupService.update(id, updateData);
        res.json({ success: true, data: group, message: 'Grupo actualizado' });
    }
    catch (error) {
        next(error);
    }
};
exports.updateGroup = updateGroup;
const deleteGroup = async (req, res, next) => {
    try {
        const { id } = req.params;
        await group_service_1.groupService.requireMembership(id, req.user.id);
        await group_service_1.groupService.delete(id);
        res.json({ success: true, message: 'Grupo eliminado' });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteGroup = deleteGroup;
const addMember = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { email } = req.body;
        if (!email) {
            res.status(400).json({ success: false, message: 'El email del usuario es requerido' });
            return;
        }
        await group_service_1.groupService.requireMembership(id, req.user.id);
        const member = await group_service_1.groupService.addMember(id, email);
        res.status(201).json({ success: true, data: member, message: 'Miembro agregado' });
    }
    catch (error) {
        next(error);
    }
};
exports.addMember = addMember;
const removeMember = async (req, res, next) => {
    try {
        const { id, userId } = req.params;
        await group_service_1.groupService.requireMembership(id, req.user.id);
        await group_service_1.groupService.removeMember(id, userId);
        res.json({ success: true, message: 'Miembro eliminado del grupo' });
    }
    catch (error) {
        next(error);
    }
};
exports.removeMember = removeMember;
//# sourceMappingURL=group.controller.js.map