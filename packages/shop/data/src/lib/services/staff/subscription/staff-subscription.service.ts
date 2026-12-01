import { Service } from '@angular/core';
import { ApiService } from '../../../api/api.service';
import { STAFF_URL } from '../STAFF_URL';
import { Observable } from 'rxjs';
import { StaffSubscriptionResponse, StaffSubscription, 
    Paginated, StaffUpdateSubscriptionRequest, 
    StaffChangePlanSubscriptionRequest } from '@mercatura/models';

@Service()
export class StaffSubscriptionService extends ApiService {
    protected override BASE_URL: string = STAFF_URL;

    getAll(params?: Record<string, string | number>): Observable<Paginated<StaffSubscription>> {
        return this.get<Paginated<StaffSubscription>>('subscriptions', params);
    }

    getOne(id: number): Observable<StaffSubscription> {
        return this.get<StaffSubscription>(`subscriptions/${id}`);
    }

    update(id: number, data: StaffUpdateSubscriptionRequest): Observable<StaffSubscription> {
        return this.patch<StaffSubscription>(`subscriptions/${id}`, data);
    }

    cancel(id: number): Observable<StaffSubscriptionResponse> {
        return this.patch<StaffSubscriptionResponse>(`subscriptions/${id}/cancel`, {}); 
    }

    changePlan(id: number, data: StaffChangePlanSubscriptionRequest): Observable<StaffSubscriptionResponse> {
        return this.patch<StaffSubscriptionResponse>(`subscriptions/${id}/change-plan`, data);
    }
}
