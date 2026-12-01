import { AccordionItem } from "@mercatura/ui";
import { USERS_CHILD } from "./children/users.child";
import { SETTINGS_CHILD } from "./children/settings.child";

export const PLATFORM_NAV_ITEMS: AccordionItem[] = [
    { id: 0,  label: 'Dashboard', icon: 'grid', route: '/dashboard' },
    { id: 1,  label: 'Tenants', icon: 'building', route: '/tenants' },
    { id: 2,  label: 'Plans', icon: 'layers', route: '/plans' },
    { id: 3,  label: 'Subscriptions', icon: 'credit-card-2-front', route: '/subscriptions' },
    { id: 4,  label: 'Billing', icon: 'receipt', route: '/billing' },
    { id: 5,  label: 'App Catalog', icon: 'box', route: '/app-catalog' },
    { id: 6,  label: 'Users', icon: 'people', route: '/users', children: USERS_CHILD },
    { id: 7,  label: 'Contacts', icon: 'envelope', route: '/contacts', },
    { id: 8,  label: 'Blog', icon: 'newspaper', route: '/blog', },
    { id: 9,  label: 'FAQ', icon: 'question-circle', route: '/faq', },
    { id: 10,  label: 'Settings', icon: 'gear', route: '/settings', children: SETTINGS_CHILD },
];