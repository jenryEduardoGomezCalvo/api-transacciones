import Group from '../models/group.model';
import GroupMember from '../models/groupMember.model';
import User from '../models/user.model';
import { Op } from 'sequelize';

export class GroupService {
  async create(name: string, description: string | undefined, currency: string | undefined, userId: string): Promise<Group> {
    const group = await Group.create({
      name,
      description: description || null,
      currency: currency || 'MXN',
      created_by: userId,
    });

    await GroupMember.create({
      group_id: group.id,
      user_id: userId,
      role: 'admin',
    });

    return group;
  }

  async getUserGroups(userId: string): Promise<Group[]> {
    const memberships = await GroupMember.findAll({
      where: { user_id: userId },
      attributes: ['group_id'],
    });

    const groupIds = memberships.map((m) => m.group_id);

    const groups = await Group.findAll({
      where: { id: { [Op.in]: groupIds } },
      include: [
        { model: User, as: 'creator', attributes: ['id', 'name', 'email'] },
        { model: GroupMember, as: 'members', include: [{ model: User, as: 'user', attributes: ['id', 'name', 'email', 'avatar_url'] }] },
      ],
      order: [['created_at', 'DESC']],
    });

    return groups;
  }

  async getById(groupId: string): Promise<Group> {
    const group = await Group.findByPk(groupId, {
      include: [
        { model: User, as: 'creator', attributes: ['id', 'name', 'email'] },
        { model: GroupMember, as: 'members', include: [{ model: User, as: 'user', attributes: ['id', 'name', 'email', 'avatar_url'] }] },
      ],
    });

    if (!group) {
      throw Object.assign(new Error('Grupo no encontrado'), { statusCode: 404 });
    }

    return group;
  }

  async update(groupId: string, data: Partial<Group>): Promise<Group> {
    const group = await Group.findByPk(groupId);

    if (!group) {
      throw Object.assign(new Error('Grupo no encontrado'), { statusCode: 404 });
    }

    await group.update(data);
    return group;
  }

  async delete(groupId: string): Promise<void> {
    const group = await Group.findByPk(groupId);

    if (!group) {
      throw Object.assign(new Error('Grupo no encontrado'), { statusCode: 404 });
    }

    await group.destroy();
  }

  async addMember(groupId: string, email: string): Promise<GroupMember> {
    const group = await Group.findByPk(groupId);
    if (!group) {
      throw Object.assign(new Error('Grupo no encontrado'), { statusCode: 404 });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      throw Object.assign(new Error('Usuario no encontrado con ese correo'), { statusCode: 404 });
    }

    const existingMember = await GroupMember.findOne({
      where: { group_id: groupId, user_id: user.id },
    });

    if (existingMember) {
      throw Object.assign(new Error('El usuario ya es miembro del grupo'), { statusCode: 400 });
    }

    const member = await GroupMember.create({
      group_id: groupId,
      user_id: user.id,
      role: 'member',
    });

    return member;
  }

  async removeMember(groupId: string, userId: string): Promise<void> {
    const member = await GroupMember.findOne({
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

  async isMember(groupId: string, userId: string): Promise<boolean> {
    const member = await GroupMember.findOne({
      where: { group_id: groupId, user_id: userId },
    });
    return !!member;
  }

  async requireMembership(groupId: string, userId: string): Promise<void> {
    const isMember = await this.isMember(groupId, userId);
    if (!isMember) {
      throw Object.assign(new Error('No eres miembro de este grupo'), { statusCode: 403 });
    }
  }
}

export const groupService = new GroupService();
