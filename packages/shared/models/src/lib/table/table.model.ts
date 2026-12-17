// DataTable
export type ColumnType = 'text' | 'badge' | 'currency' | 'date' | 'actions' | 'image';

export interface TableColumn {
    key: string;
    label: string;
    sortable?: boolean;
    width?: string;
    type?: ColumnType;
    badgeMap?: Record<string, string>; // status -> css class
};

export interface TableAction {
    id: string;
    label: string;
    icon?: string;
    danger?: boolean;
    permissions?: string[];
};

export interface TablePagination {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;  
};