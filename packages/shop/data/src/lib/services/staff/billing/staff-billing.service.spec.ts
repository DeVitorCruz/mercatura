import { TestBed } from '@angular/core/testing';
import { StaffBillingService } from './staff-billing.service';

describe('StaffBillingService', () => {
  let service: StaffBillingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StaffBillingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
