import { Request, Response, NextFunction } from 'express';
import { groupService } from '../services/group.service';

export const createGroup = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { name, description, currency } = req.body;

    if (!name) {
      res.status(400).json({ success: false, message: 'El nombre del grupo es requerido' });
      return;
    }

    const group = await groupService.create(name, description, currency, req.user!.id);

    res.status(201).json({ success: true, data: group, message: 'Grupo creado exitosamente' });
  } catch (error: any) {
    next(error);
  }
};

export const getUserGroups = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const groups = await groupService.getUserGroups(req.user!.id);

    res.json({ success: true, data: groups });
  } catch (error: any) {
    next(error);
  }
};

export const getGroupById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;

    await groupService.requireMembership(id, req.user!.id);

    const group = await groupService.getById(id);

    res.json({ success: true, data: group });
  } catch (error: any) {
    next(error);
  }
};

export const updateGroup = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, description, currency } = req.body;

    await groupService.requireMembership(id, req.user!.id);

    const updateData: any = {};
    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (currency !== undefined) updateData.currency = currency;

    const group = await groupService.update(id, updateData);

    res.json({ success: true, data: group, message: 'Grupo actualizado' });
  } catch (error: any) {
    next(error);
  }
};

export const deleteGroup = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;

    await groupService.requireMembership(id, req.user!.id);

    await groupService.delete(id);

    res.json({ success: true, message: 'Grupo eliminado' });
  } catch (error: any) {
    next(error);
  }
};

export const addMember = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const { email } = req.body;

    if (!email) {
      res.status(400).json({ success: false, message: 'El email del usuario es requerido' });
      return;
    }

    await groupService.requireMembership(id, req.user!.id);

    const member = await groupService.addMember(id, email);

    res.status(201).json({ success: true, data: member, message: 'Miembro agregado' });
  } catch (error: any) {
    next(error);
  }
};

export const removeMember = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id, userId } = req.params;

    await groupService.requireMembership(id, req.user!.id);

    await groupService.removeMember(id, userId);

    res.json({ success: true, message: 'Miembro eliminado del grupo' });
  } catch (error: any) {
    next(error);
  }
};
