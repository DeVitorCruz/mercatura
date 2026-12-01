import { SubscriptionStatus } from "../subscription/staff-subscription.model";
import { Gateway } from "../../gateway/gateway.type";

// --- Request ---
export interface StaffUpdateBillingRequest {
    gateway?: Gateway | null;
    gateway_subscription_id?: string | null;
    status?: SubscriptionStatus;
    current_period_start?: string;
    current_period_end?: string;
};