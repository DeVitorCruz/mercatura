import { FormConfig, FormField } from "@mercatura/ui";


const FIELDS: FormField[] = [
    { id: 'name', type: 'text', label: 'Name', placeholder: 'Acme Store', required: true, },
    { id: 'slug', type: 'text', label: 'Slug', placeholder: 'acme-store', required: true, },
    { id: 'user_id', type: 'select', label: 'Owner', required: true, options: [], },
    { id: 'plan_slug', type: 'select', label: 'Plan', options: [], },
];

export const TENANT_FORM: FormConfig = {
    columns: 2,
    submitLabel: 'Save Tenant',
    loadingLabel: 'Saving...',
    fields: FIELDS,
};