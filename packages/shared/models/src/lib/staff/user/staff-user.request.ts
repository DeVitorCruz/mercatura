
export type StaffUserRole = 
    'owner' | 'admin' | 'editor' | 'support' | 'tenant';

export interface StaffCreateUserRequest {
    name: string;
    email: string;
    password: string;
    role: StaffUserRole | null;
};

export interface StaffUpdateUserRequest extends Partial<Omit<StaffCreateUserRequest, 'role'>> {};
export interface StaffAssignRoleRequest {
    roles: StaffUserRole[];
};
