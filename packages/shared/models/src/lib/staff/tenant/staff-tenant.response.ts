import { StaffTenant } from "./staff-tenant.model";

export interface StaffTenantResponse {
    message?: string;
    tenant: Partial<StaffTenant>;
};