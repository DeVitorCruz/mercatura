export interface StaffUpdateSubscriptionRequest {
    plan_id?: number;
    status?: string;
    current_period_start?: string;
    current_period_end?: string;
    cancelled_at: string | null;
};

export interface StaffChangePlanSubscriptionRequest {
    plan_slug: string;
};