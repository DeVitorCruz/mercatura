import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HasPermissionDirective, StaffTenantService } from '@mercatura/shop/data';
import { StaffTenant } from '@mercatura/models';
import { DatePipe } from '@angular/common';
import { ConfirmDialogComponent } from '@mercatura/ui';

@Component({
  selector: 'app-tenant-detail',
  imports: [RouterLink, HasPermissionDirective, 
    DatePipe, ConfirmDialogComponent],
  templateUrl: './tenant-detail.component.html',
  styleUrl: './tenant-detail.component.scss',
})
export class TenantDetailComponent implements OnInit {
  private readonly tenantSvc = inject(StaffTenantService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly tenant = signal<StaffTenant | null>(null);
  readonly loading = signal<boolean>(false);
  readonly error = signal<string | null>(null);
  readonly confirmDelete = signal<boolean>(false);
  readonly deleting = signal<boolean>(false);

  ngOnInit(): void {
    const ID: number = 
      Number(this.route.snapshot.paramMap.get('id'));
    this.loading.set(true);
    this.tenantSvc.getOne(ID).subscribe({
      next: t => { this.tenant.set(t); this.loading.set(false); },
      error: () => { this.error.set('Tenant not found.'); this.loading.set(false); },
    });
  }

  onDeleteConfirmed(): void {
    this.deleting.set(true);
    this.tenantSvc.remove(this.tenant()!.id).subscribe({
      next: () => { this.router.navigate(['/tenants']); this.deleting.set(false); },
      error: () => this.deleting.set(false),
    });
  }
}
