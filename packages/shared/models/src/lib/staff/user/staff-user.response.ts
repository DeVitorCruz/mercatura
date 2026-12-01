import { StaffUser } from "./staff-user.model";

export interface StaffUserResponse {
    message?: string;
    user?: Partial<StaffUser>;
};

export interface StaffAssignRoleResponse extends Partial<StaffUser> {
    message: string;
};
