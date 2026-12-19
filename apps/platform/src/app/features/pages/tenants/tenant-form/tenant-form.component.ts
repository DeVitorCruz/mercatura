import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { forkJoin, map, Observable } from 'rxjs';
import { StaffUserService, PlatformService, 
  StaffTenantService } from '@mercatura/shop/data';
import { StaffUser, StaffTenant, Plan, 
  StaffCreateTenantRequest, StaffTenantResponse } from '@mercatura/models';
import { FormUiComponent, FormConfig, FormSelectOption } from '@mercatura/ui';
import { TENANT_FORM } from '../table-config/TENANT_FORM';

@Component({
  selector: 'app-tenant-form',
  imports: [RouterLink, FormUiComponent],
  templateUrl: './tenant-form.component.html',
  styleUrl: './tenant-form.component.scss',
})
export class TenantFormComponent implements OnInit {
  private readonly tenantSvc = inject(StaffTenantService);
  private readonly userSvc = inject(StaffUserService);
  private readonly platformSvc = inject(PlatformService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly isEdit = signal<boolean>(false);
  readonly loading = signal<boolean>(false);
  readonly saving = signal<boolean>(false);
  readonly error = signal<string | null>(null);
  readonly config = signal<FormConfig>(TENANT_FORM);

  private tenantId?: number;

  ngOnInit(): void {
    const ID: string = this.route.snapshot.paramMap.get('id')!;
    if (ID) {
      this.isEdit.set(true);
      this.tenantId = Number(ID);
    }

    this.loading.set(true);

    forkJoin({
      users: this.userSvc.getAll(),
      plans: this.platformSvc.getPlans(),
      tenant: this.tenantId ? this.tenantSvc.getOne(this.tenantId) : [null],
    }).subscribe({
      next: ({ users, plans, tenant }) => {
        this._buildConfig(users.data, plans, tenant);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load form data.');
        this.loading.set(false);
      },
    });
  }

  private _buildConfig(users: StaffUser[], plans: Plan[], tenant: StaffTenant | null): void {
    const USERS: FormSelectOption[] = 
      users.map( u => ({ label: `${u.name} ${u.email}`, value: u.id }));

    const PLANS: FormSelectOption[] = [
      { label: 'No plan', value: '', },
      ...plans.map(p => ({ label: p.name, value: p.slug })),
    ];

    const VALUES: Record<string, unknown> = tenant
      ? {
      name: tenant.name,
      slug: tenant.slug,
      user_id: tenant.owner?.id,
      plan_slug: tenant.subscription?.plan?.slug ?? '',
      } : {};
  
    const EDIT_INCLUDED = new Set(['name', 'slug']);

    const FORM_CONFIG: FormConfig = this.isEdit() ? {
      ...TENANT_FORM,
      submitLabel: 'Update Tenant',
      fields: TENANT_FORM.fields
        .filter(f => f.id && EDIT_INCLUDED.has(f.id.toLowerCase()))
        .map(f => ({ ...f, value: VALUES[f.id] ?? f.value })),
    } : {
      ...TENANT_FORM,
      submitLabel: 'Create Tenant',
      fields: TENANT_FORM.fields.map(f => ({
        ...f,
        value: VALUES[f.id] ?? f.value,
        options: f.id === 'user_id' ? USERS : f.id === 'plan_slug' ? PLANS : f.options,
      })),
    };
    
    this.config.set(FORM_CONFIG);
  }

  onSubmit(values: Record<string, any>): void {
    if (!values['name'] || !values['slug'] || (!this.isEdit() && !values['user_id'])) {
      this.error.set('Please fill all require fields.');
      return;
    }

    this.saving.set(true);
    this.error.set(null);

    const PAYLOAD: StaffCreateTenantRequest = {
      user_id: Number(values['user_id']),
      name: values['name'],
      slug: values['slug'],
      plan_slug: values['plan_slug'] || null,
    };

    const REQUEST$: Observable<StaffTenantResponse> = 
      this.isEdit() ? 
      this.tenantSvc
        .update(this.tenantId!, PAYLOAD)
        .pipe(map((t) => ({
          tenant: t,
        } as StaffTenantResponse))) 
      : this.tenantSvc.create(PAYLOAD);

    REQUEST$.subscribe({
      next: (t) => {
        this.saving.set(false);
        if (t.tenant.id) {
          this.router.navigate(['/tenants', t.tenant.id]);
        }
      }, 
      error: (err: any) => {
        this.saving.set(false);
        const ERRORS = err.error?.errors;
        this.error.set(
          ERRORS ? 
          (Object.values(ERRORS)[0] as string[])[0] 
          : 'Failed to save tenant.'
        );
      },
    });
  }
}
