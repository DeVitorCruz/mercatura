import { Route } from "@angular/router";
import { buildProfileRoutes } from "@mercatura/templates";
import { permissionGuard } from "@mercatura/shop/data";

export const PAGES: Route[] = [
    {
        path: 'dashboard',
        loadComponent: () =>
            import('./dashboard/overview/overview.component')
                .then(m => m.OverviewComponent),
    },
    {
        path: 'profile',
        children: buildProfileRoutes({
            redirectAfterSave: '/dashboard',
        }),
    },
    {
        path: '403',
        loadComponent: () => 
            import('@mercatura/ui').then(m => m.ForbiddenComponent),
    },
    // ----- Placeholer pages ----------------------
    { 
        path: 'app-catalog', 
        canActivate: [permissionGuard],
        loadComponent: () => 
            import('@mercatura/ui').then(m => m.PlaceholderComponent), 
        data: { 
            title: 'App Catalog', 
            paragraph: 'Coming soon.', 
            sgvIcon: {  name: 'box', size: 16, }, 
            permissions: ['apps.catalog.view'],
            redirectTo: '/dashboard',
        } 
    },
    { 
        path: 'tenants', 
        canActivate: [permissionGuard],
        loadComponent: () => 
            import('@mercatura/ui').then(m => m.PlaceholderComponent), 
        data: { 
            title: 'Tenants', 
            paragraph: 'Coming soon.', 
            sgvIcon: {  name: 'building', size: 16, }, 
            permissions: ['tenants.view'],
            redirectTo: '/dashboard',
        } 
    },
    { 
        path: 'tenants/:id', 
        canActivate: [permissionGuard],
        loadComponent: () => 
            import('@mercatura/ui').then(m => m.PlaceholderComponent), 
        data: { 
            title: 'Tenants Detail', 
            paragraph: 'Coming soon.', 
            sgvIcon: {  name: 'building', size: 16, }, 
            permissions: ['tenants.view'],
            redirectTo: '/dashboard',
        } 
    },
    { 
        path: 'plans', 
        canActivate: [permissionGuard],
        loadComponent: () => 
            import('@mercatura/ui').then(m => m.PlaceholderComponent), 
        data: { 
            title: 'Plans', 
            paragraph: 'Coming soon.', 
            sgvIcon: {  name: 'layers', size: 16, }, 
            permissions: ['plans.view'],
            redirectTo: '/dashboard',
        } 
    },
    { 
        path: 'subscriptions', 
        canActivate: [permissionGuard],
        loadComponent: () => 
            import('@mercatura/ui').then(m => m.PlaceholderComponent), 
        data: { 
            title: 'Subscriptions', 
            paragraph: 'Coming soon.', 
            sgvIcon: {  name: 'credit-card-2-front', size: 16, }, 
            permissions: ['subscriptions.view'],
            redirectTo: '/dashboard',
        } 
    },
    { 
        path: 'billing', 
        canActivate: [permissionGuard],
        loadComponent: () => 
            import('@mercatura/ui').then(m => m.PlaceholderComponent), 
        data: { 
            title: 'Billing', 
            paragraph: 'Coming soon.', 
            sgvIcon: {  name: 'receipt', size: 16, }, 
            permissions: ['billing.view'],
            redirectTo: '/dashboard',
        } 
    },
    { 
        path: 'users', 
        canActivate: [permissionGuard],
        loadComponent: () => 
            import('@mercatura/ui').then(m => m.PlaceholderComponent), 
        data: { 
            title: 'Users', 
            paragraph: 'Coming soon.', 
            sgvIcon: {  name: 'people', size: 16, }, 
            permissions: ['users.view'],
            redirectTo: '/dashboard',
        } 
    },
    { 
        path: 'contacts', 
        canActivate: [permissionGuard],
        loadComponent: () => 
            import('@mercatura/ui').then(m => m.PlaceholderComponent), 
        data: { 
            title: 'Contacts', 
            paragraph: 'Coming soon.', 
            sgvIcon: {  name: 'envelope', size: 16, }, 
            permissions: ['platform.contacts.view-any'],
            redirectTo: '/dashboard',
        } 
    },
    { 
        path: 'blog', 
        canActivate: [permissionGuard],
        loadComponent: () => 
            import('@mercatura/ui').then(m => m.PlaceholderComponent), 
        data: { 
            title: 'Blog', 
            paragraph: 'Coming soon.', 
            sgvIcon: {  name: 'newspaper', size: 16, }, 
            permissions: ['platform.blog.view'],
            redirectTo: '/dashboard',
        } 
    },
    { 
        path: 'faq', 
        canActivate: [permissionGuard],
        loadComponent: () => 
            import('@mercatura/ui').then(m => m.PlaceholderComponent), 
        data: { 
            title: 'FAQ', 
            paragraph: 'Coming soon.', 
            sgvIcon: {  name: 'question-circle', size: 16, }, 
            permissions: ['platform.faq.view'],
            redirectTo: '/dashboard',
        } 
    },
    { 
        path: 'settings', 
        loadComponent: () => 
            import('@mercatura/ui').then(m => m.PlaceholderComponent), 
        data: { 
            title: 'Settings', 
            paragraph: 'This page is under construction.', 
            sgvIcon: {  name: 'balloon', size: 16, }, 
        } 
    },
]; 