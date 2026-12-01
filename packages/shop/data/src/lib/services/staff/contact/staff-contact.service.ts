import { Service } from '@angular/core';
import { STAFF_URL } from '../STAFF_URL';
import { ApiService } from '../../../api/api.service';
import { Observable } from 'rxjs';
import { Paginated, StaffContact, 
    StaffContactResponse, StaffReplyContactRequest } from '@mercatura/models';

@Service()
export class StaffContactService extends ApiService {
    protected override BASE_URL: string = STAFF_URL;

    getAll(params?: Record<string, string | number>): Observable<Paginated<StaffContact>> {
        return this.get<Paginated<StaffContact>>('contacts', params);
    }

    getOne(id: number): Observable<StaffContact> {
        return this.get<StaffContact>(`contacts/${id}`);
    }

    reply(id: number, data: StaffReplyContactRequest): Observable<StaffContactResponse> {
        return this.post<StaffContactResponse>(`contacts/${id}/reply`, data);
    }

    remove(id: number): Observable<StaffContactResponse> {
        return this.delete<StaffContactResponse>(`contacts/${id}`);  
    }
}
