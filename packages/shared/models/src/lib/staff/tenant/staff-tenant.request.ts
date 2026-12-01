// --- Request ---
export interface StaffCreateTenantRequest {
    user_id: number;
    name: string;
    slug: string;
    plan_slug: string | null;
};

export interface StaffUpdateTenantRequest extends Partial<StaffCreateTenantRequest> {};