import { TableColumn } from "@mercatura/models";

export const COLUMNS: TableColumn[] = [
    { key: 'id', label: 'ID', sortable: false, },
    { key: 'name', label: 'Name', sortable: true, },
    { key: 'slug', label: 'Slug', sortable: false, },
    { key: 'is_active', label: 'Status', sortable: false, },
    { key: 'created_at', label: 'Created', sortable: true, },
];