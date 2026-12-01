import { StaffSubscription } from "./staff-subscription.model";

export interface StaffSubscriptionResponse {
    message?: string;
    subscription?: StaffSubscription;
};

export interface StaffTenantSubscriptionResponse extends Partial<StaffSubscription> {
    is_active: boolean;
    days_left: string;
};