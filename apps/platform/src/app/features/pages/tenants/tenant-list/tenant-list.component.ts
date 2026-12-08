import { Component, inject, OnInit, signal } from '@angular/core';
import { ConfirmDialogComponent, DataTableComponent, SearchBarComponent } from '@mercatura/ui';
import { StaffTenantService } from '@mercatura/shop/data';
import { Paginated, StaffTenant, SearchFilter, 
  TableColumn, TableAction } from '@mercatura/models';
import { Router, RouterLink } from '@angular/router';
import { HasPermissionDirective } from '@mercatura/shop/data';
import { COLUMNS } from '../table-config/COLUMNS';
import { ACTIONS } from '../table-config/ACTIONS';

@Component({
  selector: 'app-tenant-list',
  imports: [RouterLink, SearchBarComponent, 
    DataTableComponent, ConfirmDialogComponent,
    HasPermissionDirective
  ],
  templateUrl: './tenant-list.component.html',
  styleUrl: './tenant-list.component.scss',
})
export class TenantListComponent implements OnInit {
  private readonly tenantSvc = inject(StaffTenantService);
  private readonly router = inject(Router);
  
  readonly tenants = signal<StaffTenant[]>([]);
  readonly pagination = signal<Omit<Paginated<StaffTenant>, 'data'> | null>(null);
  readonly loading = signal<boolean>(false);
  readonly deleting = signal<boolean>(false);
  readonly deleteTarget = signal<StaffTenant | null>(null);

  readonly COLUMNS: TableColumn[] = COLUMNS;
  readonly ACTIONS: TableAction[] = ACTIONS;

  searchFilters: SearchFilter[] = [];

  private search: string = '';
  private currentPage: number = 1;
  
  ngOnInit(): void {
    this._load();
  }

  private _load(): void {
    this.loading.set(true);
    this.tenantSvc.getAll({
      search: this.search,
      page: this.currentPage,
    }).subscribe({
      next: (res: Paginated<StaffTenant>) => {
        const {data, ...meta} = res;
        this.tenants.set(data);
        this.pagination.set(meta);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  onSearch(term: string): void {
    this.search = term;
    this.currentPage = 1;
    this._load();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this._load();
  }

  onRowAction(event: { action: string, row: StaffTenant }): void {
    switch(event.action) {
      case 'view': 
        this.router.navigate(['/tenants', event.row.id]);
        break;
      case 'edit':
        this.router.navigate(['/tenants', event.row.id, 'edit']);
        break;
      case 'delete':
        this.deleteTarget.set(event.row);
        break;
    }
  }

  onDeleteConfirmed(): void {
    const TARGET: StaffTenant = this.deleteTarget()!;
    if (!TARGET) return;
    this.deleting.set(true);
    this.tenantSvc.remove(TARGET.id).subscribe({
      next: () => {
        this.deleteTarget.set(null);
        this.deleting.set(false);
        this._load();
      },
      error: () => this.deleting.set(false)
    });
  }

  onDeleteCancelled(): void {
    this.deleteTarget.set(null);
  }
}
