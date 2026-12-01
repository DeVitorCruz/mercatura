import { TestBed } from '@angular/core/testing';
import { StaffSubscriptionService } from './staff-subscription.service';

describe('StaffSubscriptionService', () => {
  let service: StaffSubscriptionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StaffSubscriptionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
