import { TestBed } from '@angular/core/testing';
import { StaffTenantService } from './staff-tenant.service';

describe('StaffTenantService', () => {
  let service: StaffTenantService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StaffTenantService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
