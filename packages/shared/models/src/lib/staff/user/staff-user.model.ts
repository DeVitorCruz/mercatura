import { User } from "../../user/user.model";
import { StaffTenant } from "../tenant/staff-tenant.model";

export interface StaffUser extends User {
    tenant?: Partial<StaffTenant>;
};