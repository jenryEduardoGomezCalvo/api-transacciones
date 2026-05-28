import Group from '../models/group.model';
import GroupMember from '../models/groupMember.model';
export declare class GroupService {
    create(name: string, description: string | undefined, currency: string | undefined, userId: string): Promise<Group>;
    getUserGroups(userId: string): Promise<Group[]>;
    getById(groupId: string): Promise<Group>;
    update(groupId: string, data: Partial<Group>): Promise<Group>;
    delete(groupId: string): Promise<void>;
    addMember(groupId: string, email: string): Promise<GroupMember>;
    removeMember(groupId: string, userId: string): Promise<void>;
    isMember(groupId: string, userId: string): Promise<boolean>;
    requireMembership(groupId: string, userId: string): Promise<void>;
}
export declare const groupService: GroupService;
//# sourceMappingURL=group.service.d.ts.map