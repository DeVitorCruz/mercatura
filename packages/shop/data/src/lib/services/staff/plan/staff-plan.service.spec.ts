import { TestBed } from '@angular/core/testing';
import { StaffPlanService } from './staff-plan.service';

describe('StaffPlanService', () => {
  let service: StaffPlanService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StaffPlanService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
