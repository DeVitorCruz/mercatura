import { Service } from '@angular/core';
import { STAFF_URL } from '../STAFF_URL';
import { ApiService } from '../../../api/api.service';
import { Observable } from 'rxjs';
import { StaffPlanResponse, StaffCreatePlanRequest, 
    StaffPlan, StaffUpdatePlanRequest } from '@mercatura/models';

@Service()
export class StaffPlanService extends ApiService {
    protected override BASE_URL: string = STAFF_URL;

    create(data: StaffCreatePlanRequest): Observable<StaffPlanResponse> {
        return this.post<StaffPlanResponse>('plans', data);
    }

    update(id: number, data: StaffUpdatePlanRequest): Observable<StaffPlan> {
        return this.patch<StaffPlan>(`plans/${id}`, data); 
    }

    remove(id: number): Observable<StaffPlanResponse> {
        return this.delete<StaffPlanResponse>(`users/${id}`);
    }
}
