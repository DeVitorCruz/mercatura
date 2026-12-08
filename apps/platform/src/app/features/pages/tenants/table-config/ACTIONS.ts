import { TableAction } from "@mercatura/models";

export const ACTIONS: TableAction[] = [
    {
        id: 'view',
        label: 'View',
        icon: 'eye',
        permissions: ['tenants.view'],
    },
    {
        id: 'edit',
        label: 'Edit',
        icon: 'pencil',
        permissions: ['tenants.edit'],
    },
    {
        id: 'delete',
        label: 'Delete',
        icon: 'trash',
        danger: true,
        permissions: ['tenants.delete'],
    },
];