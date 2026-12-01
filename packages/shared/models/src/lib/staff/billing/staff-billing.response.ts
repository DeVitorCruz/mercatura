import { StaffSubscription } from "../subscription/staff-subscription.model";

export interface StaffBillingResponse {
    message: string;
    subscription: Partial<StaffSubscription>;
};