import { Service } from '@angular/core';
import { ApiService } from '../../../api/api.service';
import { STAFF_URL } from '../STAFF_URL';
import { Observable } from 'rxjs';
import { Paginated, StaffFaq, StaffCreateFaqRequest, 
    StaffUpdateFaqRequest, StaffFaqResponse } from '@mercatura/models';

@Service()
export class StaffFaqService extends ApiService {
    protected override BASE_URL: string = STAFF_URL;

    getAll(params?: Record<string, string | number>): Observable<Paginated<StaffFaq>> {
        return this.get<Paginated<StaffFaq>>('faq', params);
    }

    getOne(id: number): Observable<StaffFaq> {
        return this.get<StaffFaq>(`faq/${id}`);
    }

    create(data: StaffCreateFaqRequest): Observable<StaffFaqResponse> {
        return this.post<StaffFaqResponse>('faq', data); 
    }

    update(id: number, data: StaffUpdateFaqRequest): Observable<StaffFaqResponse> {
        return this.patch<StaffFaqResponse>(`faq/${id}`, data);
    }

    remove(id: number): Observable<StaffFaqResponse> {
        return this.delete<StaffFaqResponse>(`faq/${id}`);
    }
}
